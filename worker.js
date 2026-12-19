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
  .bal { font-size: 22px; font-weight: 700; }
  .muted { opacity: .7; font-size: 13px; }
  nav { display: flex; border-bottom: 1px solid #8884; }
  nav button { flex: 1; padding: 12px; border: 0; background: none; font-size: 14px; color: inherit; opacity: .6; }
  nav button.active { opacity: 1; font-weight: 700; border-bottom: 2px solid var(--tg-theme-button-color, #2481cc); }
  main { padding: 16px; }
  .card { background: var(--tg-theme-secondary-bg-color, #f2f2f7); border-radius: 12px; padding: 14px; margin-bottom: 12px; }
  .card h3 { margin: 0 0 6px; font-size: 16px; }
  .ok { color: #2a9d52; font-weight: 600; }
  button { padding: 10px 14px; border-radius: 8px; border: 1px solid #8884;
           background: var(--tg-theme-bg-color, #fff); color: inherit; margin: 4px 4px 0 0; font-size: 14px; }
  button.primary { background: var(--tg-theme-button-color, #2481cc); color: var(--tg-theme-button-text-color, #fff); border: 0; }
  input, select, textarea { width: 100%; box-sizing: border-box; padding: 10px; margin: 4px 0 10px;
    border-radius: 8px; border: 1px solid #8884; font-size: 15px;
    background: var(--tg-theme-bg-color, #fff); color: inherit; }
  label { font-size: 13px; opacity: .8; }
  code { word-break: break-all; background: #8882; padding: 2px 4px; border-radius: 4px; }
  .hidden { display: none !important; }
  #ad-screen { position: fixed; inset: 0; z-index: 99; background: var(--tg-theme-bg-color, #fff);
    display: flex; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; }
  #ad-screen.gone { display: none; }
  .ad-box { width: 100%; max-width: 360px; text-align: center; }
  .ad-tag { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; opacity: .6; margin-bottom: 10px; }
  .ad-visual { height: 200px; border-radius: 16px; color: #fff; padding: 20px; box-sizing: border-box;
    background: linear-gradient(135deg, #2481cc, #7b5cff);
    display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .ad-title { font-size: 22px; font-weight: 700; }
  .ad-sub { font-size: 13px; opacity: .85; margin-top: 6px; }
  #ad-continue { width: 100%; padding: 14px; font-size: 16px; margin: 18px 0 0; }
  #ad-continue:disabled { opacity: .5; }
  .ad-logo { margin-top: 22px; display: flex; align-items: center; justify-content: center;
    gap: 8px; font-weight: 700; font-size: 15px; opacity: .85; }
</style>
</head>
<body>

<div id="ad-screen">
  <div class="ad-box">
    <div class="ad-tag">Sponsored</div>
    <div class="ad-visual">
      <div class="ad-title">Earn by watching ads</div>
      <div class="ad-sub">Publishers earn for every verified view</div>
    </div>
    <button class="primary" id="ad-continue" disabled onclick="closeAd()">Continue (<span id="ad-count">5</span>)</button>
    <div class="ad-logo">
      <svg width="28" height="28" viewBox="0 0 28 28">
        <rect width="28" height="28" rx="7" fill="#2481cc"/>
        <path d="M7 19 L14 7 L21 19 Z" fill="#fff"/>
      </svg>
      <span>AdsPublisher</span>
    </div>
  </div>
</div>

<header>
  <div class="muted" id="hello"></div>
  <div class="muted">Available balance</div>
  <div class="bal" id="bal">--</div>
  <div class="muted" id="pend"></div>
</header>

<nav>
  <button data-tab="publish" class="active" onclick="showTab('publish')">Publish</button>
  <button data-tab="advertise" onclick="showTab('advertise')">Advertise</button>
  <button data-tab="wallet" onclick="showTab('wallet')">Wallet</button>
  <button data-tab="admin" id="admin-btn" class="hidden" onclick="showTab('admin')">Admin</button>
</nav>

<main>

  <section id="tab-publish">
    <div class="card">
      <h3>Add your bot</h3>
      <p class="muted">Publishers earn 0.75 USDT per 1000 views.</p>
      <label>Your bot username</label>
      <input id="p-bot" placeholder="@yourbot">
      <button class="primary" onclick="pubCode()">Get verification code</button>
      <button onclick="pubVerify()">Verify</button>
      <button onclick="pubRotate()">New key</button>
      <div id="p-msg" class="muted" style="margin-top:8px"></div>
    </div>
    <div class="card">
      <h3>Your bots</h3>
      <div id="p-list"></div>
    </div>
  </section>

  <section id="tab-advertise" class="hidden">
    <div class="card">
      <h3>Add funds</h3>
      <p class="muted">Minimum deposit 50 USDT. Send the payment, then contact @vinicius001jr with your Telegram ID and the transaction hash. An admin credits your balance after checking it.</p>
      <div class="muted">USDT (BEP20)</div>
      <code id="dep-bep">--</code>
      <div class="muted" style="margin-top:8px">Bitcoin</div>
      <code id="dep-btc">--</code>
    </div>
    <div class="card">
      <h3>New campaign</h3>
      <label>Type and price</label>
      <select id="c-type" onchange="showRate()">
        <option value="view">Views: 15 USDT per 1000 views</option>
        <option value="channel_join">Channel subscribers: 15 USDT per 1000</option>
        <option value="bot_start">Bot start: 20 USDT per 1000</option>
      </select>
      <p class="muted" id="c-rate"></p>
      <label>Target (@username)</label>
      <input id="c-target" placeholder="@yourbot or @yourchannel">
      <label>Title</label>
      <input id="c-title" maxlength="100">
      <label>Text</label>
      <textarea id="c-body" rows="3" maxlength="300"></textarea>
      <label>Image URL (https, optional)</label>
      <input id="c-image">
      <label>Countries (ALL, or codes like US,NG,GB)</label>
      <input id="c-countries" value="ALL">
      <label>Total budget (USDT, minimum 15)</label>
      <input id="c-budget" type="number" step="0.01">
      <label>Daily budget (USDT, optional)</label>
      <input id="c-daily" type="number" step="0.01">
      <button class="primary" onclick="createCampaign()">Submit for approval</button>
    </div>
    <h3>My campaigns</h3>
    <div id="my-list"></div>
  </section>

  <section id="tab-wallet" class="hidden">
    <div class="card">
      <h3>Balance</h3>
      <div class="bal" id="w-avail">--</div>
      <div class="muted" id="w-pend"></div>
    </div>
    <div class="card">
      <h3>Withdraw</h3>
      <label>Amount (USDT, minimum 10)</label>
      <input id="w-amount" type="number" step="0.01">
      <label>Method</label>
      <select id="w-method">
        <option value="usdt_bep20">USDT (BEP20), no fee</option>
        <option value="btc">Bitcoin, 2 USDT fee</option>
      </select>
      <label>Wallet address</label>
      <input id="w-address">
      <button class="primary" onclick="withdraw()">Request withdrawal</button>
      <p class="muted">Withdrawals are reviewed by an admin before payment.</p>
    </div>
    <h3>History</h3>
    <div id="w-list"></div>
  </section>

  <section id="tab-admin" class="hidden">
    <div class="card">
      <h3>Credit a deposit</h3>
      <label>User ID</label>
      <input id="d-uid" type="number">
      <label>Amount (USDT, minimum 50)</label>
      <input id="d-amount" type="number" step="0.01">
      <label>Transaction hash</label>
      <input id="d-tx">
      <button class="primary" onclick="adminDeposit()">Credit</button>
    </div>
    <h3>Campaigns</h3>
    <div id="a-campaigns"></div>
    <h3>Withdrawals</h3>
    <div id="a-withdrawals"></div>
  </section>

</main>

<script>
const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }
let ME = {};
let memDevice = null;
const TYPE_NAMES = { view: "Views", channel_join: "Channel subscribers", bot_start: "Bot start" };
const RATE_TEXT = {
  view: "15 USDT per 1000 views. Shown to users as sponsored ads.",
  channel_join: "15 USDT per 1000 subscribers. Pending verification before it is served.",
  bot_start: "20 USDT per 1000 bot starts. Pending verification before it is served."
};

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}
function fm(micro) { return (Number(micro || 0) / 1000000).toFixed(2); }
function alertMsg(m) { tg ? tg.showAlert(m) : alert(m); }

function getDevice() {
  try {
    let d = localStorage.getItem("adsDevice");
    if (!d) {
      d = Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem("adsDevice", d);
    }
    return d;
  } catch (e) {
    if (!memDevice) memDevice = Math.random().toString(36).slice(2);
    return memDevice;
  }
}

async function api(path, body) {
  const res = await fetch(path, {
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      "X-Init-Data": tg ? tg.initData : "",
      "X-Device": getDevice()
    },
    body: body ? JSON.stringify(body) : undefined
  });
  let data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) throw new Error(data.error || "Request failed (" + res.status + ")");
  return data;
}

async function loadMe() {
  ME = await api("/api/me");
  $("hello").textContent = "Hi, " + ME.first_name;
  $("bal").textContent = fm(ME.available_micro) + " USDT";
  $("pend").textContent = ME.pending_micro > 0
    ? "Pending " + fm(ME.pending_micro) + " USDT (locked " + ME.hold_days + " days)" : "";
  $("admin-btn").classList.toggle("hidden", !ME.is_admin);
}

function showTab(name) {
  ["publish", "advertise", "wallet", "admin"].forEach(function (t) {
    $("tab-" + t).classList.toggle("hidden", t !== name);
  });
  document.querySelectorAll("nav button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.tab === name);
  });
  if (name === "publish") loadPublish();
  if (name === "advertise") loadAdvertise();
  if (name === "wallet") loadWallet();
  if (name === "admin") loadAdmin();
}

// ---------- Publish ----------
function botInput() { return $("p-bot").value.trim(); }

async function loadPublish() {
  const list = await api("/api/publishers");
  $("p-list").innerHTML = list.length ? list.map(function (p) {
    const status = p.verified
      ? '<span class="ok">Verified</span> · ' + p.views + ' views'
      : 'Not verified. Code: <code>' + esc(p.verify_code) + '</code>';
    return '<div class="card"><h3>' + esc(p.bot_username) + '</h3><div class="muted">' + status + '</div></div>';
  }).join("") : '<p class="muted">No bots yet.</p>';
}

async function pubCode() {
  try {
    const r = await api("/api/publisher/add", { bot: botInput() });
    $("p-msg").innerHTML = "Put this code in your bot About text: <code>" + esc(r.code) +
      "</code><br>Then tap Verify.";
    loadPublish();
  } catch (e) { alertMsg(e.message); }
}

async function pubVerify() {
  try {
    const r = await api("/api/publisher/verify", { bot: botInput() });
    $("p-msg").innerHTML = r.key
      ? "Verified. Your SDK key (shown once, save it now): <code>" + esc(r.key) + "</code>"
      : "This bot is already verified.";
    loadPublish();
  } catch (e) { alertMsg(e.message); }
}

async function pubRotate() {
  try {
    const r = await api("/api/publisher/rotate", { bot: botInput() });
    $("p-msg").innerHTML = "New key (the old key stops working now): <code>" + esc(r.key) + "</code>";
  } catch (e) { alertMsg(e.message); }
}

// ---------- Advertise ----------
function showRate() {
  $("c-rate").textContent = RATE_TEXT[$("c-type").value] || "";
}

async function loadAdvertise() {
  $("dep-bep").textContent = ME.deposit_bep20 || "Not set yet";
  $("dep-btc").textContent = ME.deposit_btc || "Not set yet";
  showRate();
  const list = await api("/api/campaigns/mine");
  $("my-list").innerHTML = list.length ? list.map(function (c) {
    return '<div class="card"><h3>#' + c.id + ' ' + esc(c.title) + '</h3><div class="muted">' +
      esc(TYPE_NAMES[c.ad_type] || c.ad_type) + ' · ' + esc(c.target) + ' · ' + esc(c.countries) +
      '<br>Spent ' + fm(c.spent_micro) + ' of ' + fm(c.budget_micro) +
      '<br>Status: ' + esc(c.status) + '</div></div>';
  }).join("") : '<p class="muted">No campaigns yet.</p>';
}

async function createCampaign() {
  try {
    await api("/api/campaigns", {
      ad_type: $("c-type").value,
      target: $("c-target").value,
      title: $("c-title").value,
      body: $("c-body").value,
      image: $("c-image").value,
      countries: $("c-countries").value,
      budget: $("c-budget").value,
      daily: $("c-daily").value
    });
    alertMsg("Campaign sent for admin approval. The budget was reserved from your balance.");
    await loadMe();
    loadAdvertise();
  } catch (e) { alertMsg(e.message); }
}

// ---------- Wallet ----------
async function loadWallet() {
  $("w-avail").textContent = fm(ME.available_micro) + " USDT";
  $("w-pend").textContent = ME.pending_micro > 0
    ? "Pending " + fm(ME.pending_micro) + " USDT. It becomes available " + ME.hold_days + " days after each view."
    : "No pending earnings.";
  const list = await api("/api/withdrawals");
  $("w-list").innerHTML = list.length ? list.map(function (w) {
    return '<div class="card"><div class="muted">' + esc(w.method) + ' · ' + fm(w.amount_micro) +
      ' USDT · fee ' + fm(w.fee_micro) + '<br>Status: ' + esc(w.status) +
      (w.tx ? ' · ' + esc(w.tx) : '') + '</div></div>';
  }).join("") : '<p class="muted">No withdrawals yet.</p>';
}

async function withdraw() {
  try {
    await api("/api/withdraw", {
      amount: $("w-amount").value,
      method: $("w-method").value,
      address: $("w-address").value
    });
    alertMsg("Withdrawal requested. An admin will review it.");
    await loadMe();
    loadWallet();
  } catch (e) { alertMsg(e.message); }
}

// ---------- Admin ----------
function campCard(c) {
  let btns = "";
  if (c.status === "pending") {
    btns = '<button class="primary" onclick="campAct(' + c.id + ',&quot;approve&quot;)">Approve</button>' +
           '<button onclick="campAct(' + c.id + ',&quot;reject&quot;)">Reject and refund</button>';
  } else if (c.status === "active") {
    btns = '<button onclick="campAct(' + c.id + ',&quot;pause&quot;)">Pause</button>' +
           '<button onclick="campAct(' + c.id + ',&quot;close&quot;)">Close and refund</button>';
  } else if (c.status === "paused") {
    btns = '<button onclick="campAct(' + c.id + ',&quot;resume&quot;)">Resume</button>' +
           '<button onclick="campAct(' + c.id + ',&quot;close&quot;)">Close and refund</button>';
  }
  return '<div class="card"><h3>#' + c.id + ' ' + esc(c.title) + '</h3><div class="muted">' +
    esc(TYPE_NAMES[c.ad_type] || c.ad_type) + ' · ' + esc(c.target) + ' · ' + esc(c.countries) +
    '<br>Price ' + fm(c.cpm_micro) + ' per 1000 · Budget ' + fm(c.budget_micro) + ' · Spent ' + fm(c.spent_micro) +
    '<br>Advertiser ' + c.advertiser + ' · Status: ' + esc(c.status) + '</div>' + btns + '</div>';
}

function wdCard(w) {
  const actions = w.status === "pending"
    ? '<input id="tx' + w.id + '" placeholder="Transaction hash">' +
      '<button class="primary" onclick="wdAct(' + w.id + ',&quot;paid&quot;)">Mark paid</button>' +
      '<button onclick="wdAct(' + w.id + ',&quot;reject&quot;)">Reject and refund</button>'
    : "";
  return '<div class="card"><h3>#' + w.id + ' ' + esc(w.method) + '</h3><div class="muted">User ' +
    w.user_id + ' · Requested ' + fm(w.amount_micro) + ' · Fee ' + fm(w.fee_micro) +
    ' · Net to send ' + fm(w.amount_micro - w.fee_micro) + ' USDT<br>' + esc(w.address) +
    '<br>Status: ' + esc(w.status) + (w.tx ? ' · tx ' + esc(w.tx) : '') + '</div>' + actions + '</div>';
}

async function loadAdmin() {
  const d = await api("/api/admin/overview");
  $("a-campaigns").innerHTML = d.campaigns.length ? d.campaigns.map(campCard).join("")
    : '<p class="muted">No campaigns.</p>';
  $("a-withdrawals").innerHTML = d.withdrawals.length ? d.withdrawals.map(wdCard).join("")
    : '<p class="muted">No withdrawals.</p>';
}

async function campAct(id, action) {
  try {
    await api("/api/admin/campaign", { id: id, action: action });
    loadAdmin();
  } catch (e) { alertMsg(e.message); }
}

async function wdAct(id, action) {
  try {
    const tx = action === "paid" ? $("tx" + id).value : "";
    await api("/api/admin/withdrawal", { id: id, action: action, tx: tx });
    loadAdmin();
  } catch (e) { alertMsg(e.message); }
}

async function adminDeposit() {
  try {
    await api("/api/admin/deposit", {
      user_id: $("d-uid").value,
      amount: $("d-amount").value,
      tx: $("d-tx").value
    });
    alertMsg("Deposit credited.");
  } catch (e) { alertMsg(e.message); }
}

// ---------- Sponsored intro ----------
let adLeft = 5;
const adTimer = setInterval(function () {
  adLeft--;
  $("ad-count").textContent = adLeft;
  if (adLeft <= 0) {
    clearInterval(adTimer);
    $("ad-continue").disabled = false;
    $("ad-continue").textContent = "Continue";
  }
}, 1000);
function closeAd() { $("ad-screen").classList.add("gone"); }

loadMe().then(function () { showTab("publish"); }).catch(function (e) { alertMsg(e.message); });
</script>
</body>
</html>`;

const enc = new TextEncoder();
const M = 1000000;                 // 1 USDT in micro-units
const MIN_DEPOSIT = 50 * M;
const MIN_BUDGET = 15 * M;
const MIN_WITHDRAW = 10 * M;
const BTC_FEE = 2 * M;
const HOLD_SECONDS = 7 * 86400;    // publisher earnings locked for 7 days
const MAX_AUTH_AGE = 86400;

// Advertiser price per 1000 units (set by the platform, not the advertiser)
const RATES = {
  view: 15 * M,          // 15 USDT per 1000 views
  channel_join: 15 * M,  // 15 USDT per 1000 subscribers
  bot_start: 20 * M,     // 20 USDT per 1000 bot starts
};

// Publisher payout per view: 0.75 USDT per 1000 views = 750 micro per view
const PUB_VIEW_MICRO = 750;
// Publisher payout per subscriber or bot start. NOT CONFIRMED YET: set to 0.
const PUB_ACTION_MICRO = 0;

class Problem extends Error {
  constructor(msg, status = 400) { super(msg); this.status = status; }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
}

function now() { return Math.floor(Date.now() / 1000); }
function today() { return new Date().toISOString().slice(0, 10); }

function admins(env) {
  return new Set((env.ADMIN_IDS || "").split(",").map(s => Number(s.trim())).filter(Boolean));
}

async function body(request) {
  try { return await request.json(); } catch (e) { return {}; }
}

function toHex(bytes) {
  return [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
}

function randomHex(bytes) {
  return toHex(crypto.getRandomValues(new Uint8Array(bytes)));
}

async function sha256Hex(text) {
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text))));
}

async function hmacBytes(keyBytes, message) {
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}

async function hmacHex(secret, message) {
  return toHex(await hmacBytes(enc.encode(secret), message));
}

function toMicro(v) {
  const n = Number(v);
  if (!isFinite(n) || n <= 0) throw new Problem("Enter a valid amount.");
  return Math.round(n * M);
}

// Checks that a request really came from Telegram. Returns the user or null.
async function verifyInitData(initData, token) {
  if (!initData || !token) return null;
  const params = new URLSearchParams(initData);
  const received = params.get("hash");
  if (!received) return null;
  params.delete("hash");
  const check = [...params.keys()].sort().map(k => k + "=" + params.get(k)).join("\n");
  const secret = await hmacBytes(enc.encode("WebAppData"), token);
  const expected = toHex(await hmacBytes(secret, check));
  if (expected !== received) return null;
  if (now() - Number(params.get("auth_date") || 0) > MAX_AUTH_AGE) return null;
  const user = JSON.parse(params.get("user") || "{}");
  return user.id ? user : null;
}

async function sumAvailable(db, uid, t) {
  const r = await db.prepare(
    "SELECT COALESCE(SUM(amount_micro),0) AS s FROM ledger WHERE user_id=? AND available_at<=?"
  ).bind(uid, t).first();
  return r.s;
}

function normBot(raw) {
  const s = String(raw || "").trim().replace(/^@/, "");
  if (!/^[A-Za-z0-9_]{5,32}$/.test(s) || !/bot$/i.test(s)) {
    throw new Problem("Enter your bot username, like @mybot.");
  }
  return "@" + s;
}

function normCountries(raw) {
  const s = String(raw || "ALL").trim().toUpperCase();
  if (s === "" || s === "ALL") return "ALL";
  const list = [...new Set(s.split(",").map(x => x.trim()).filter(Boolean))];
  if (!list.every(c => /^[A-Z]{2}$/.test(c))) {
    throw new Problem("Countries must be ALL or 2-letter codes like US,NG,GB.");
  }
  return list.join(",");
}

async function bindDevice(db, uid, device) {
  if (!device) throw new Problem("Device not recognised. Reopen the app.", 400);
  const byDevice = await db.prepare("SELECT tg_id FROM devices WHERE device_id=?").bind(device).first();
  if (byDevice && byDevice.tg_id !== uid) {
    throw new Problem("This device is already linked to another advertiser account.", 403);
  }
  const byUser = await db.prepare("SELECT device_id FROM devices WHERE tg_id=?").bind(uid).first();
  if (byUser && byUser.device_id !== device) {
    throw new Problem("This advertiser account is already linked to another device.", 403);
  }
  await db.prepare("INSERT OR IGNORE INTO devices (device_id, tg_id, created_at) VALUES (?,?,?)")
    .bind(device, uid, now()).run();
}

async function publisherByKey(db, key) {
  if (!key) return null;
  return db.prepare("SELECT * FROM publishers WHERE key_hash=? AND verified=1")
    .bind(await sha256Hex(String(key))).first();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/") {
        return new Response(PAGE, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/sdk/ad" && request.method === "GET") return await sdkAd(url, env);
      if (url.pathname === "/sdk/impression" && request.method === "POST") return await sdkImpression(request, env);
      if (url.pathname.startsWith("/api/")) return await handleApi(request, url, env);
      return new Response("Not found", { status: 404 });
    } catch (e) {
      if (e instanceof Problem) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: "Server error." }, 500);
    }
  },
};

// ---------- SDK (used by publisher bots, not by Telegram users) ----------

async function sdkAd(url, env) {
  const db = env.DB;
  const pub = await publisherByKey(db, url.searchParams.get("key"));
  if (!pub) throw new Problem("Invalid publisher key.", 401);
  const viewer = (url.searchParams.get("viewer") || "").slice(0, 64);
  if (!viewer) throw new Problem("Missing viewer.");
  const country = (url.searchParams.get("country") || "XX").toUpperCase().slice(0, 2);
  const day = today();
  const vkey = await sha256Hex(pub.id + ":" + viewer);

  // Only "view" campaigns are served until subscriber and bot-start verification is built.
  const ad = await db.prepare(
    "SELECT c.id, c.ad_type, c.target, c.title, c.body, c.image, c.cpm_micro FROM campaigns c " +
    "WHERE c.status='active' AND c.ad_type='view' " +
    "AND c.spent_micro + (c.cpm_micro/1000) <= c.budget_micro " +
    "AND (c.countries='ALL' OR instr(',' || c.countries || ',', ',' || ? || ',') > 0) " +
    "AND NOT EXISTS (SELECT 1 FROM impressions i WHERE i.ad_id=c.id AND i.viewer_key=? AND i.day=?) " +
    "AND (SELECT COALESCE(SUM(i2.cost_micro),0) FROM impressions i2 WHERE i2.ad_id=c.id AND i2.day=?) " +
    "+ (c.cpm_micro/1000) <= c.daily_micro " +
    "ORDER BY RANDOM() LIMIT 1"
  ).bind(country, vkey, day, day).first();

  if (!ad) return json({ ad: null });

  const link = "https://t.me/" + ad.target.slice(1);
  const token = await hmacHex(env.BOT_TOKEN, ad.id + "|" + pub.id + "|" + viewer + "|" + day);
  return json({ ad: { id: ad.id, title: ad.title, body: ad.body, image: ad.image, url: link, token } });
}

async function sdkImpression(request, env) {
  const b = await body(request);
  const db = env.DB;
  const pub = await publisherByKey(db, b.key);
  if (!pub) throw new Problem("Invalid publisher key.", 401);

  const adId = Number(b.ad_id);
  const viewer = String(b.viewer || "").slice(0, 64);
  const day = today();
  if (!Number.isInteger(adId) || !viewer) throw new Problem("Invalid request.");

  const expected = await hmacHex(env.BOT_TOKEN, adId + "|" + pub.id + "|" + viewer + "|" + day);
  if (b.token !== expected) throw new Problem("Invalid token.", 403);

  const camp = await db.prepare("SELECT * FROM campaigns WHERE id=? AND status='active' AND ad_type='view'")
    .bind(adId).first();
  if (!camp) return json({ counted: false, reason: "inactive" });

  const cost = Math.floor(camp.cpm_micro / 1000);
  const vkey = await sha256Hex(pub.id + ":" + viewer);
  const seen = await db.prepare("SELECT 1 FROM impressions WHERE ad_id=? AND viewer_key=? AND day=?")
    .bind(adId, vkey, day).first();
  if (seen) return json({ counted: false, reason: "already" });

  try {
    // One transaction. Each step runs only if the previous one changed a row.
    const res = await db.batch([
      db.prepare(
        "UPDATE campaigns SET spent_micro = spent_micro + ? WHERE id=? AND status='active' " +
        "AND spent_micro + ? <= budget_micro " +
        "AND (SELECT COALESCE(SUM(cost_micro),0) FROM impressions WHERE ad_id=? AND day=?) + ? <= daily_micro"
      ).bind(cost, adId, cost, adId, day, cost),
      db.prepare(
        "INSERT INTO impressions (ad_id, viewer_key, day, publisher_id, cost_micro, created_at) " +
        "SELECT ?, ?, ?, ?, ?, ? WHERE changes()>0"
      ).bind(adId, vkey, day, pub.id, cost, now()),
      db.prepare(
        "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
        "SELECT ?, ?, 'earning', ?, ?, ? WHERE changes()>0"
      ).bind(pub.owner, PUB_VIEW_MICRO, "earn:" + adId + ":" + vkey + ":" + day, now() + HOLD_SECONDS, now()),
    ]);
    return json({ counted: res[1].meta.changes === 1 });
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String(e))) return json({ counted: false, reason: "already" });
    throw e;
  }
}

// ---------- Mini App API ----------

async function handleApi(request, url, env) {
  const user = await verifyInitData(request.headers.get("X-Init-Data") || "", env.BOT_TOKEN);
  if (!user) throw new Problem("Open this app from Telegram.", 401);

  const db = env.DB;
  const p = url.pathname, m = request.method;
  const device = (request.headers.get("X-Device") || "").slice(0, 64);
  const isAdmin = admins(env).has(user.id);

  await db.prepare(
    "INSERT INTO users (tg_id, first_name, username, created_at) VALUES (?,?,?,?) " +
    "ON CONFLICT(tg_id) DO UPDATE SET first_name=excluded.first_name, username=excluded.username"
  ).bind(user.id, user.first_name || "", user.username || null, now()).run();

  if (m === "GET" && p === "/api/me") return meRoute(db, user, env, isAdmin);
  if (m === "GET" && p === "/api/publishers") return publisherList(db, user);
  if (m === "POST" && p === "/api/publisher/add") return publisherAdd(await body(request), db, user);
  if (m === "POST" && p === "/api/publisher/verify") return publisherVerify(await body(request), db, user);
  if (m === "POST" && p === "/api/publisher/rotate") return publisherRotate(await body(request), db, user);
  if (m === "GET" && p === "/api/campaigns/mine") return myCampaigns(db, user);
  if (m === "POST" && p === "/api/campaigns") return createCampaign(await body(request), db, user, device);
  if (m === "GET" && p === "/api/withdrawals") return myWithdrawals(db, user);
  if (m === "POST" && p === "/api/withdraw") return withdraw(await body(request), db, user);

  if (p.startsWith("/api/admin/")) {
    if (!isAdmin) throw new Problem("Admins only.", 403);
    return adminRoute(request, url, db);
  }
  return json({ error: "Not found" }, 404);
}

async function meRoute(db, user, env, isAdmin) {
  const t = now();
  const available = await sumAvailable(db, user.id, t);
  const pend = await db.prepare(
    "SELECT COALESCE(SUM(amount_micro),0) AS s FROM ledger WHERE user_id=? AND kind='earning' AND available_at>?"
  ).bind(user.id, t).first();
  return json({
    id: user.id,
    first_name: user.first_name || "",
    is_admin: isAdmin,
    available_micro: available,
    pending_micro: pend.s,
    hold_days: HOLD_SECONDS / 86400,
    deposit_bep20: env.DEPOSIT_BEP20 || "",
    deposit_btc: env.DEPOSIT_BTC || "",
  });
}

async function publisherList(db, user) {
  const { results } = await db.prepare(
    "SELECT p.id, p.bot_username, p.verified, p.verify_code, " +
    "(SELECT COUNT(*) FROM impressions i WHERE i.publisher_id=p.id) AS views " +
    "FROM publishers p WHERE p.owner=? ORDER BY p.id DESC"
  ).bind(user.id).all();
  return json(results);
}

async function publisherAdd(b, db, user) {
  const bot = normBot(b.bot);
  const row = await db.prepare("SELECT * FROM publishers WHERE bot_username=?").bind(bot).first();
  if (row) {
    if (row.owner !== user.id) throw new Problem("This bot is registered to another account.", 409);
    return json({ bot, code: row.verify_code, verified: !!row.verified });
  }
  const code = "ADSP-" + randomHex(4).toUpperCase();
  await db.prepare("INSERT INTO publishers (owner, bot_username, verify_code, created_at) VALUES (?,?,?,?)")
    .bind(user.id, bot, code, now()).run();
  return json({ bot, code, verified: false });
}

async function publisherVerify(b, db, user) {
  const bot = normBot(b.bot);
  const row = await db.prepare("SELECT * FROM publishers WHERE bot_username=? AND owner=?")
    .bind(bot, user.id).first();
  if (!row) throw new Problem("Add your bot first.", 404);
  if (row.verified) return json({ bot, verified: true });

  // Reads the bot's public profile page and looks for the code in its About text.
  const r = await fetch("https://t.me/" + bot.slice(1), { headers: { "User-Agent": "Mozilla/5.0" } });
  const html = await r.text();
  if (!html.includes(row.verify_code)) {
    throw new Problem("Code not found on your bot profile. Put " + row.verify_code +
      " in the bot About text, wait a minute, then try again.", 400);
  }
  const key = randomHex(24);
  await db.prepare("UPDATE publishers SET verified=1, key_hash=? WHERE id=?")
    .bind(await sha256Hex(key), row.id).run();
  return json({ bot, verified: true, key });
}

async function publisherRotate(b, db, user) {
  const bot = normBot(b.bot);
  const row = await db.prepare("SELECT * FROM publishers WHERE bot_username=? AND owner=?")
    .bind(bot, user.id).first();
  if (!row || !row.verified) throw new Problem("Verify this bot first.", 400);
  const key = randomHex(24);
  await db.prepare("UPDATE publishers SET key_hash=? WHERE id=?").bind(await sha256Hex(key), row.id).run();
  return json({ bot, key });
}

async function myCampaigns(db, user) {
  const { results } = await db.prepare(
    "SELECT id, ad_type, target, title, countries, cpm_micro, budget_micro, daily_micro, spent_micro, status " +
    "FROM campaigns WHERE advertiser=? ORDER BY id DESC"
  ).bind(user.id).all();
  return json(results);
}

async function createCampaign(b, db, user, device) {
  await bindDevice(db, user.id, device);

  const adType = b.ad_type;
  if (!RATES[adType]) throw new Problem("Choose views, channel subscribers, or bot start.");

  const target = String(b.target || "").trim();
  if (!/^@[A-Za-z0-9_]{4,32}$/.test(target)) throw new Problem("Target must be a @username.");
  if (adType === "bot_start" && !/bot$/i.test(target)) {
    throw new Problem("Bot start needs a bot username ending in bot.");
  }
  if (adType === "channel_join" && /bot$/i.test(target)) {
    throw new Problem("Channel subscribers needs a channel username, not a bot.");
  }

  const title = String(b.title || "").trim().slice(0, 100);
  if (!title) throw new Problem("Title is required.");
  const text = String(b.body || "").trim().slice(0, 300);
  const image = String(b.image || "").trim().slice(0, 300);
  if (image && !/^https:\/\//.test(image)) throw new Problem("Image must be an https link.");
  const countries = normCountries(b.countries);

  const cpm = RATES[adType];                 // price is set by the platform
  const budget = toMicro(b.budget);
  if (budget < MIN_BUDGET) throw new Problem("Minimum total budget is 15 USDT.");
  const daily = b.daily ? toMicro(b.daily) : budget;
  if (daily < Math.floor(cpm / 1000) || daily > budget) {
    throw new Problem("Daily budget must be at least one unit's price and no more than the total budget.");
  }

  const t = now();
  const res = await db.batch([
    db.prepare(
      "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
      "SELECT ?, ?, 'campaign_fund', ?, 0, ? " +
      "WHERE (SELECT COALESCE(SUM(amount_micro),0) FROM ledger WHERE user_id=? AND available_at<=?) >= ?"
    ).bind(user.id, -budget, "fund:" + crypto.randomUUID(), t, user.id, t, budget),
    db.prepare(
      "INSERT INTO campaigns (advertiser, ad_type, target, title, body, image, countries, " +
      "cpm_micro, budget_micro, daily_micro, status, created_at) " +
      "SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ? WHERE changes()>0"
    ).bind(user.id, adType, target, title, text, image || null, countries, cpm, budget, daily, t),
  ]);
  if (res[0].meta.changes !== 1) throw new Problem("Not enough balance. Ask an admin to top up.", 402);
  return json({ id: res[1].meta.last_row_id });
}

async function myWithdrawals(db, user) {
  const { results } = await db.prepare(
    "SELECT id, amount_micro, fee_micro, method, status, tx, created_at FROM withdrawals " +
    "WHERE user_id=? ORDER BY id DESC LIMIT 50"
  ).bind(user.id).all();
  return json(results);
}

async function withdraw(b, db, user) {
  const amount = toMicro(b.amount);
  const method = b.method;
  if (method !== "usdt_bep20" && method !== "btc") throw new Problem("Choose USDT (BEP20) or Bitcoin.");
  const address = String(b.address || "").trim();
  if (address.length < 10 || address.length > 120) throw new Problem("Enter a valid wallet address.");
  if (amount < MIN_WITHDRAW) throw new Problem("Minimum withdrawal is 10 USDT.");
  const fee = method === "btc" ? BTC_FEE : 0;
  if (amount - fee <= 0) throw new Problem("Amount is too small to cover the fee.");

  const t = now();
  const ref = crypto.randomUUID();
  const res = await db.batch([
    db.prepare(
      "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
      "SELECT ?, ?, 'withdraw', ?, 0, ? " +
      "WHERE (SELECT COALESCE(SUM(amount_micro),0) FROM ledger WHERE user_id=? AND available_at<=?) >= ?"
    ).bind(user.id, -amount, "wd:" + ref, t, user.id, t, amount),
    db.prepare(
      "INSERT INTO withdrawals (ref, user_id, amount_micro, fee_micro, method, address, created_at) " +
      "SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes()>0"
    ).bind(ref, user.id, amount, fee, method, address, t),
  ]);
  if (res[1].meta.changes !== 1) throw new Problem("Not enough available balance.", 402);
  return json({ ok: true });
}

// ---------- Admin ----------

async function adminRoute(request, url, db) {
  const p = url.pathname, m = request.method;
  if (m === "GET" && p === "/api/admin/overview") return adminOverview(db);
  if (m === "POST" && p === "/api/admin/campaign") return adminCampaign(await body(request), db);
  if (m === "POST" && p === "/api/admin/deposit") return adminDeposit(await body(request), db);
  if (m === "POST" && p === "/api/admin/withdrawal") return adminWithdrawal(await body(request), db);
  return json({ error: "Not found" }, 404);
}

async function adminOverview(db) {
  const c = await db.prepare("SELECT * FROM campaigns ORDER BY (status='pending') DESC, id DESC LIMIT 100").all();
  const w = await db.prepare("SELECT * FROM withdrawals ORDER BY (status='pending') DESC, id DESC LIMIT 100").all();
  return json({ campaigns: c.results, withdrawals: w.results });
}

async function adminCampaign(b, db) {
  const id = Number(b.id);
  const c = await db.prepare("SELECT * FROM campaigns WHERE id=?").bind(id).first();
  if (!c) throw new Problem("Campaign not found.", 404);

  // action: [new status, allowed current statuses, give unused budget back?]
  const rules = {
    approve: ["active", ["pending"], false],
    reject: ["rejected", ["pending"], true],
    pause: ["paused", ["active"], false],
    resume: ["active", ["paused"], false],
    close: ["closed", ["active", "paused"], true],
  };
  const rule = rules[b.action];
  if (!rule) throw new Problem("Unknown action.");
  const [newStatus, allowed, refunds] = rule;
  if (!allowed.includes(c.status)) throw new Problem("That action is not allowed for this campaign status.", 400);

  const refund = c.budget_micro - c.spent_micro;
  const stmts = [
    db.prepare("UPDATE campaigns SET status=? WHERE id=? AND status=?").bind(newStatus, id, c.status),
  ];
  if (refunds && refund > 0) {
    stmts.push(db.prepare(
      "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
      "SELECT ?, ?, 'refund', ?, 0, ? WHERE changes()>0"
    ).bind(c.advertiser, refund, "refund:camp:" + id, now()));
  }
  await db.batch(stmts);
  return json({ ok: true });
}

async function adminDeposit(b, db) {
  const uid = Number(b.user_id);
  if (!Number.isInteger(uid)) throw new Problem("Invalid user ID.");
  const amount = toMicro(b.amount);
  if (amount < MIN_DEPOSIT) throw new Problem("Minimum deposit is 50 USDT.");
  const tx = String(b.tx || "").trim();
  if (tx.length < 6) throw new Problem("Enter the transaction hash.");
  try {
    await db.prepare(
      "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) VALUES (?,?,'deposit',?,0,?)"
    ).bind(uid, amount, "dep:" + tx, now()).run();
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String(e))) throw new Problem("This transaction was already credited.", 409);
    throw e;
  }
  return json({ ok: true });
}

async function adminWithdrawal(b, db) {
  const id = Number(b.id);
  const w = await db.prepare("SELECT * FROM withdrawals WHERE id=?").bind(id).first();
  if (!w || w.status !== "pending") throw new Problem("This withdrawal is not pending.", 404);

  if (b.action === "paid") {
    const tx = String(b.tx || "").trim();
    if (tx.length < 6) throw new Problem("Enter the transaction hash.");
    await db.prepare("UPDATE withdrawals SET status='paid', tx=? WHERE id=? AND status='pending'")
      .bind(tx, id).run();
    return json({ ok: true });
  }
  if (b.action === "reject") {
    await db.batch([
      db.prepare("UPDATE withdrawals SET status='rejected' WHERE id=? AND status='pending'").bind(id),
      db.prepare(
        "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
        "SELECT ?, ?, 'refund', ?, 0, ? WHERE changes()>0"
      ).bind(w.user_id, w.amount_micro, "refund:wd:" + w.ref, now()),
    ]);
    return json({ ok: true });
  }
  throw new Problem("Unknown action.");
}