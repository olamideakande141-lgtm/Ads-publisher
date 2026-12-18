const PAGE = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>AdsPublisher</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  body { margin: 0; font-family: -apple-system, system-ui, sans-serif;
         background: var(--tg-theme-bg-color, #fff); color: var(--tg-theme-text-color, #000); }
  header { padding: 14px 16px; background: var(--tg-theme-secondary-bg-color, #f2f2f7); }
  header .bal { font-size: 22px; font-weight: 700; }
  header .muted { font-size: 13px; opacity: .7; }
  nav { display: flex; border-bottom: 1px solid #8884; }
  nav button { flex: 1; padding: 12px; border: 0; background: none; font-size: 14px;
               color: inherit; opacity: .6; }
  nav button.active { opacity: 1; font-weight: 700; border-bottom: 2px solid var(--tg-theme-button-color, #2481cc); }
  main { padding: 16px; }
  .card { background: var(--tg-theme-secondary-bg-color, #f2f2f7); border-radius: 12px;
          padding: 14px; margin-bottom: 12px; }
  .card h3 { margin: 0 0 6px; font-size: 16px; }
  .muted { opacity: .7; font-size: 13px; }
  .done { color: #2a9d52; font-weight: 600; }
  button { padding: 10px 14px; border-radius: 8px; border: 1px solid #8884;
           background: var(--tg-theme-bg-color, #fff); color: inherit; margin: 4px 4px 0 0; font-size: 14px; }
  button.primary { background: var(--tg-theme-button-color, #2481cc);
                   color: var(--tg-theme-button-text-color, #fff); border: 0; }
  input, select { width: 100%; box-sizing: border-box; padding: 10px; margin: 4px 0 10px;
                  border-radius: 8px; border: 1px solid #8884; font-size: 15px;
                  background: var(--tg-theme-bg-color, #fff); color: inherit; }
  label { font-size: 13px; opacity: .8; }
  .hidden { display: none !important; }
</style>
</head>
<body>

<header>
  <div class="muted">Balance</div>
  <div class="bal" id="bal">--</div>
  <div class="muted" id="hello"></div>
</header>

<nav>
  <button data-tab="earn" class="active" onclick="showTab('earn')">Earn</button>
  <button data-tab="advertise" onclick="showTab('advertise')">Advertise</button>
  <button data-tab="wallet" onclick="showTab('wallet')">Wallet</button>
  <button data-tab="admin" id="admin-btn" class="hidden" onclick="showTab('admin')">Admin</button>
</nav>

<main>
  <section id="tab-earn">
    <div id="earn-list"></div>
  </section>

  <section id="tab-advertise" class="hidden">
    <div class="card">
      <h3>Create a campaign</h3>
      <label>Title</label>
      <input id="c-title" maxlength="100" placeholder="Join our news channel">
      <label>Channel (@username, bot must be admin)</label>
      <input id="c-target" placeholder="@yourchannel">
      <label>Link to show (optional)</label>
      <input id="c-url" placeholder="https://...">
      <label>Reward per claim (e.g. 0.50)</label>
      <input id="c-reward" type="number" step="0.01" min="0.01">
      <label>Total budget (e.g. 10.00)</label>
      <input id="c-budget" type="number" step="0.01" min="0.01">
      <button class="primary" onclick="createCampaign()">Create campaign</button>
    </div>
    <h3>My campaigns</h3>
    <div id="my-list"></div>
  </section>

  <section id="tab-wallet" class="hidden">
    <div class="card">
      <h3>Your balance</h3>
      <div class="bal" id="wallet-bal">--</div>
      <p class="muted">Rewards are added here when you claim. Deposits are added by an admin for now.</p>
    </div>
  </section>

  <section id="tab-admin" class="hidden">
    <div class="card">
      <h3>Credit a balance</h3>
      <label>Telegram user ID</label>
      <input id="a-uid" type="number">
      <label>Amount</label>
      <input id="a-amount" type="number" step="0.01">
      <label>Reference (unique, e.g. invoice number)</label>
      <input id="a-ref">
      <button class="primary" onclick="adminCredit()">Credit</button>
    </div>
    <div class="card">
      <h3>Pause or resume a campaign</h3>
      <label>Campaign ID</label>
      <input id="a-cid" type="number">
      <select id="a-status"><option value="paused">Pause</option><option value="active">Resume</option></select>
      <button class="primary" onclick="adminStatus()">Apply</button>
    </div>
  </section>
</main>

<script>
const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }
let campaigns = [];

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}
function money(c) { return (Number(c) / 100).toFixed(2); }
function toCents(v) { return Math.round(parseFloat(v) * 100); }
function alertMsg(m) { tg ? tg.showAlert(m) : alert(m); }

async function api(path, body) {
  const res = await fetch(path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", "X-Init-Data": tg ? tg.initData : "" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

async function loadMe() {
  const me = await api("/api/me");
  document.getElementById("bal").textContent = money(me.balance_cents);
  document.getElementById("wallet-bal").textContent = money(me.balance_cents);
  document.getElementById("hello").textContent = "Hi, " + me.first_name;
  document.getElementById("admin-btn").classList.toggle("hidden", !me.is_admin);
}

function showTab(name) {
  document.querySelectorAll("main > section").forEach(function (s) {
    s.classList.toggle("hidden", s.id !== "tab-" + name);
  });
  document.querySelectorAll("nav button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.tab === name);
  });
  if (name === "earn") loadEarn();
  if (name === "advertise") loadMine();
}

async function loadEarn() {
  campaigns = await api("/api/campaigns");
  const el = document.getElementById("earn-list");
  if (!campaigns.length) { el.innerHTML = '<p class="muted">No active tasks right now.</p>'; return; }
  el.innerHTML = campaigns.map(function (c) {
    const action = c.claimed
      ? '<p class="done">✅ Claimed</p>'
      : '<button onclick="openChannel(' + c.id + ')">1. Join channel</button>' +
        '<button class="primary" onclick="claim(' + c.id + ')">2. Claim reward</button>';
    return '<div class="card"><h3>' + esc(c.title) + '</h3>' +
      '<div class="muted">Reward ' + money(c.reward_cents) + ' · ' + money(c.remaining_cents) + ' left</div>' +
      action + '</div>';
  }).join("");
}

function openChannel(id) {
  const c = campaigns.find(function (x) { return x.id === id; });
  if (!c) return;
  const url = "https://t.me/" + c.target_chat.replace("@", "");
  tg ? tg.openTelegramLink(url) : window.open(url);
}

async function claim(id) {
  try {
    const r = await api("/api/claim", { campaign_id: id });
    alertMsg("🎉 Reward credited: " + money(r.reward_cents));
    await loadMe();
    loadEarn();
  } catch (e) { alertMsg(e.message); }
}

async function createCampaign() {
  try {
    await api("/api/campaigns", {
      title: document.getElementById("c-title").value,
      target_chat: document.getElementById("c-target").value,
      url: document.getElementById("c-url").value,
      reward_cents: toCents(document.getElementById("c-reward").value),
      budget_cents: toCents(document.getElementById("c-budget").value),
    });
    alertMsg("Campaign created. Budget moved from your balance.");
    await loadMe();
    loadMine();
  } catch (e) { alertMsg(e.message); }
}

async function loadMine() {
  const list = await api("/api/my-campaigns");
  const el = document.getElementById("my-list");
  if (!list.length) { el.innerHTML = '<p class="muted">You have no campaigns yet.</p>'; return; }
  el.innerHTML = list.map(function (c) {
    return '<div class="card"><h3>#' + c.id + ' ' + esc(c.title) + '</h3>' +
      '<div class="muted">Reward ' + money(c.reward_cents) + ' · Spent ' + money(c.spent_cents) +
      ' of ' + money(c.budget_cents) + ' · ' + esc(c.status) + '</div></div>';
  }).join("");
}

async function adminCredit() {
  try {
    await api("/api/admin/credit", {
      user_id: document.getElementById("a-uid").value,
      amount_cents: toCents(document.getElementById("a-amount").value),
      reference: document.getElementById("a-ref").value,
    });
    alertMsg("Balance credited.");
  } catch (e) { alertMsg(e.message); }
}

async function adminStatus() {
  try {
    await api("/api/admin/campaign-status", {
      campaign_id: document.getElementById("a-cid").value,
      status: document.getElementById("a-status").value,
    });
    alertMsg("Campaign updated.");
  } catch (e) { alertMsg(e.message); }
}

loadMe().then(function () { loadEarn(); }).catch(function (e) { alertMsg(e.message); });
</script>
</body>
</html>`;

const enc = new TextEncoder();
const MAX_AUTH_AGE = 86400;

class Problem extends Error {
  constructor(msg, status = 400) { super(msg); this.status = status; }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json" },
  });
}

function now() { return Math.floor(Date.now() / 1000); }

function admins(env) {
  return new Set((env.ADMIN_IDS || "").split(",").map(s => Number(s.trim())).filter(Boolean));
}

async function body(request) {
  try { return await request.json(); } catch { return {}; }
}

async function hmacBytes(keyBytes, message) {
  const key = await crypto.subtle.importKey("raw", keyBytes,
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}

function toHex(bytes) {
  return [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
}

// Checks that the request really came from Telegram. Returns the user or null.
async function verifyInitData(initData, token) {
  if (!initData || !token) return null;
  const params = new URLSearchParams(initData);
  const received = params.get("hash");
  if (!received) return null;
  params.delete("hash");
  const check = [...params.keys()].sort()
    .map(k => k + "=" + params.get(k)).join("\n");
  const secret = await hmacBytes(enc.encode("WebAppData"), token);
  const expected = toHex(await hmacBytes(secret, check));
  if (expected !== received) return null;
  if (now() - Number(params.get("auth_date") || 0) > MAX_AUTH_AGE) return null;
  const user = JSON.parse(params.get("user") || "{}");
  return user.id ? user : null;
}

async function isMember(chat, uid, token) {
  const r = await fetch("https://api.telegram.org/bot" + token + "/getChatMember?chat_id=" +
    encodeURIComponent(chat) + "&user_id=" + uid);
  const data = await r.json();
  if (!data.ok) return null;
  return ["member", "administrator", "creator"].includes(data.result.status);
}

async function balance(db, uid) {
  const r = await db.prepare("SELECT COALESCE(SUM(amount_cents),0) AS b FROM ledger WHERE user_id=?")
    .bind(uid).first();
  return r.b;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/") {
        return new Response(PAGE, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname.startsWith("/api/")) {
        return await handleApi(request, url, env);
      }
      return new Response("Not found", { status: 404 });
    } catch (e) {
      if (e instanceof Problem) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: "Server error." }, 500);
    }
  },
};

async function handleApi(request, url, env) {
  const user = await verifyInitData(request.headers.get("X-Init-Data") || "", env.BOT_TOKEN);
  if (!user) throw new Problem("Open this app from Telegram.", 401);

  const db = env.DB;
  await db.prepare(
    "INSERT INTO users (tg_id, first_name, username, created_at) VALUES (?,?,?,?) " +
    "ON CONFLICT(tg_id) DO UPDATE SET first_name=excluded.first_name, username=excluded.username"
  ).bind(user.id, user.first_name || "", user.username || null, now()).run();

  const p = url.pathname, m = request.method;
  const isAdmin = admins(env).has(user.id);

  if (m === "GET" && p === "/api/me") {
    return json({
      id: user.id, first_name: user.first_name || "",
      balance_cents: await balance(db, user.id), is_admin: isAdmin,
    });
  }

  if (m === "GET" && p === "/api/campaigns") {
    const { results } = await db.prepare(
      "SELECT id, title, url, target_chat, reward_cents, budget_cents - spent_cents AS remaining_cents, " +
      "EXISTS(SELECT 1 FROM claims WHERE user_id=? AND campaign_id=campaigns.id) AS claimed " +
      "FROM campaigns WHERE status='active' AND budget_cents - spent_cents >= reward_cents " +
      "ORDER BY id DESC"
    ).bind(user.id).all();
    return json(results.map(r => ({ ...r, claimed: !!r.claimed })));
  }

  if (m === "GET" && p === "/api/my-campaigns") {
    const { results } = await db.prepare(
      "SELECT id, title, reward_cents, budget_cents, spent_cents, status " +
      "FROM campaigns WHERE advertiser=? ORDER BY id DESC"
    ).bind(user.id).all();
    return json(results);
  }

  if (m === "POST" && p === "/api/campaigns") return createCampaign(request, db, user);
  if (m === "POST" && p === "/api/claim") return claim(request, db, user, env);

  if (m === "POST" && p === "/api/admin/credit") {
    if (!isAdmin) throw new Problem("Admins only.", 403);
    return adminCredit(request, db);
  }
  if (m === "POST" && p === "/api/admin/campaign-status") {
    if (!isAdmin) throw new Problem("Admins only.", 403);
    return adminStatus(request, db);
  }

  return new Response("Not found", { status: 404 });
}

async function createCampaign(request, db, user) {
  const b = await body(request);
  const title = String(b.title ?? "").trim().slice(0, 100);
  const target = String(b.target_chat ?? "").trim();
  const link = String(b.url ?? "").trim().slice(0, 300) || null;
  const reward = Number(b.reward_cents), budget = Number(b.budget_cents);

  if (!title) throw new Problem("Title is required.");
  if (!(target.startsWith("@") && target.length > 3)) {
    throw new Problem("Channel must look like @yourchannel, and the bot must be its admin.");
  }
  if (!Number.isInteger(reward) || !Number.isInteger(budget)) {
    throw new Problem("Reward and budget must be numbers.");
  }
  if (reward <= 0 || budget < reward) throw new Problem("Budget must cover at least one reward.");

  const t = now();
  // Both statements run as one transaction. The second only inserts if the first charged the balance.
  const res = await db.batch([
    db.prepare(
      "INSERT INTO ledger (user_id, amount_cents, kind, ref_key, created_at) " +
      "SELECT ?, ?, 'campaign_fund', ?, ? " +
      "WHERE (SELECT COALESCE(SUM(amount_cents),0) FROM ledger WHERE user_id=?) >= ?"
    ).bind(user.id, -budget, "fund:" + crypto.randomUUID(), t, user.id, budget),
    db.prepare(
      "INSERT INTO campaigns (advertiser, title, target_chat, url, reward_cents, budget_cents, created_at) " +
      "SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes() > 0"
    ).bind(user.id, title, target, link, reward, budget, t),
  ]);
  if (res[0].meta.changes !== 1) throw new Problem("Not enough balance. Ask an admin to top up.", 402);
  return json({ id: res[1].meta.last_row_id });
}

async function claim(request, db, user, env) {
  const b = await body(request);
  const cid = Number(b.campaign_id);
  if (!Number.isInteger(cid)) throw new Problem("Invalid campaign.");

  const camp = await db.prepare("SELECT * FROM campaigns WHERE id=?").bind(cid).first();
  if (!camp || camp.status !== "active") throw new Problem("This campaign is not active.", 404);

  const done = await db.prepare("SELECT 1 FROM claims WHERE user_id=? AND campaign_id=?")
    .bind(user.id, cid).first();
  if (done) throw new Problem("You already claimed this.", 409);

  const joined = await isMember(camp.target_chat, user.id, env.BOT_TOKEN);
  if (joined === null) throw new Problem("Could not verify membership. Try again later.", 503);
  if (!joined) throw new Problem("Join the channel first, then claim.", 403);

  const reward = camp.reward_cents;
  let res;
  try {
    // One transaction: spend budget, then credit ledger, then record claim.
    // Each later step only runs if the previous one changed a row.
    res = await db.batch([
      db.prepare(
        "UPDATE campaigns SET spent_cents = spent_cents + ? " +
        "WHERE id=? AND status='active' AND budget_cents - spent_cents >= ?"
      ).bind(reward, cid, reward),
      db.prepare(
        "INSERT INTO ledger (user_id, amount_cents, kind, ref_key, created_at) " +
        "SELECT ?, ?, 'reward', ?, ? WHERE changes() > 0"
      ).bind(user.id, reward, "claim:" + cid + ":" + user.id, now()),
      db.prepare(
        "INSERT INTO claims (user_id, campaign_id, created_at) " +
        "SELECT ?, ?, ? WHERE changes() > 0"
      ).bind(user.id, cid, now()),
    ]);
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String(e))) throw new Problem("You already claimed this.", 409);
    throw e;
  }
  if (res[0].meta.changes !== 1) throw new Problem("This campaign has run out of budget.", 410);
  return json({ reward_cents: reward });
}

async function adminCredit(request, db) {
  const b = await body(request);
  const uid = Number(b.user_id), amount = Number(b.amount_cents);
  const ref = String(b.reference ?? "").trim();
  if (!Number.isInteger(uid) || !Number.isInteger(amount)) {
    throw new Problem("User ID and amount must be numbers.");
  }
  if (!ref) throw new Problem("A reference note is required.");
  try {
    await db.prepare(
      "INSERT INTO ledger (user_id, amount_cents, kind, ref_key, created_at) VALUES (?,?,?,?,?)"
    ).bind(uid, amount, "admin_credit", "admin:" + ref, now()).run();
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String(e))) throw new Problem("That reference was already used.", 409);
    throw e;
  }
  return json({ ok: true });
}

async function adminStatus(request, db) {
  const b = await body(request);
  const cid = Number(b.campaign_id);
  if (!Number.isInteger(cid)) throw new Problem("Invalid campaign.");
  if (b.status !== "active" && b.status !== "paused") {
    throw new Problem("Status must be active or paused.");
  }
  const res = await db.prepare("UPDATE campaigns SET status=? WHERE id=?")
    .bind(b.status, cid).run();
  if (res.meta.changes !== 1) throw new Problem("Campaign not found.", 404);
  return json({ ok: true });
}
