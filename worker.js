const PAGE = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ads Network</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  :root {
    --bg: #070B16; --bg2: #10182A; --card: #131E33;
    --blue: #168BFF; --cyan: #00C8FF; --purple: #873DFF; --gold: #D4AF37;
    --white: #FFFFFF; --muted: #AAB7CE;
    --ok: #22C55E; --warn: #F59E0B; --err: #EF4444;
  }
  * { box-sizing: border-box; }
  html, body { background: var(--bg); }
  body {
    margin: 0; font-family: Roboto, system-ui, -apple-system, sans-serif;
    color: var(--white); padding-bottom: 92px; min-height: 100vh;
    background:
      radial-gradient(circle at 15% 0%, rgba(135,61,255,.22), transparent 40%),
      radial-gradient(circle at 90% 10%, rgba(0,200,255,.18), transparent 40%),
      var(--bg);
  }
  .top {
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px; background: rgba(16,24,42,.85);
    border-bottom: 1px solid rgba(0,200,255,.35);
    box-shadow: 0 6px 24px rgba(0,200,255,.12);
    position: sticky; top: 0; z-index: 5;
  }
  .brand { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 800; letter-spacing: .02em; }
  .coin {
    width: 30px; height: 30px; border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #fff3b0, var(--gold) 60%, #8a6d12);
    box-shadow: 0 0 14px rgba(212,175,55,.6);
    display: flex; align-items: center; justify-content: center; color: #1a1305; font-weight: 900; font-size: 14px;
  }
  .hi { font-size: 12px; color: var(--muted); margin-right: 8px; }
  .adm {
    background: linear-gradient(90deg, var(--gold), #f3d56b); color: #1a1305; border: 0;
    border-radius: 999px; padding: 7px 14px; font-size: 12px; font-weight: 800;
  }
  .modes { display: flex; gap: 8px; padding: 14px 16px; }
  .mode {
    flex: 1; border-radius: 999px; padding: 11px; font-weight: 700; font-size: 14px;
    background: transparent; color: var(--muted); border: 1px solid rgba(22,139,255,.35);
  }
  .mode.on {
    background: linear-gradient(90deg, var(--blue), var(--purple)); color: var(--white);
    border-color: transparent; box-shadow: 0 0 18px rgba(22,139,255,.45);
  }
  .hero {
    position: relative; overflow: hidden; border-radius: 28px; padding: 24px; margin: 14px 16px;
    background: linear-gradient(160deg, #0b1f3f, #070B16 70%);
    border: 1px solid rgba(0,200,255,.45);
    box-shadow: 0 0 30px rgba(22,139,255,.25), inset 0 0 40px rgba(135,61,255,.12);
  }
  .hero::after {
    content: ""; position: absolute; right: -40px; top: -40px; width: 180px; height: 180px; border-radius: 50%;
    background: radial-gradient(circle, rgba(212,175,55,.35), transparent 65%); pointer-events: none;
  }
  .badge {
    display: inline-block; border: 1px solid rgba(0,200,255,.5); border-radius: 999px;
    padding: 6px 12px; font-size: 11px; letter-spacing: .16em; font-weight: 700; text-transform: uppercase; color: var(--cyan);
  }
  .hero h1 { font-size: 28px; line-height: 1.15; margin: 16px 0 8px; }
  .hero p { font-size: 14px; line-height: 1.5; color: var(--muted); margin: 0; }
  .cta {
    width: 100%; margin-top: 18px; border: 0; border-radius: 999px; padding: 15px;
    background: linear-gradient(90deg, var(--blue), var(--cyan)); color: var(--white);
    font-weight: 800; font-size: 14px; letter-spacing: .06em; text-transform: uppercase;
    box-shadow: 0 0 22px rgba(0,200,255,.45);
  }
  .box {
    background: linear-gradient(160deg, rgba(19,30,51,.95), rgba(16,24,42,.95));
    border: 1px solid rgba(22,139,255,.28); border-radius: 22px; padding: 18px; margin: 0 16px 14px;
    box-shadow: 0 8px 24px rgba(0,0,0,.35), 0 0 16px rgba(22,139,255,.08);
  }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 0 16px 14px; }
  .grid .box { margin: 0; }
  .ico {
    width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
    font-size: 20px; background: rgba(0,200,255,.12); border: 1px solid rgba(0,200,255,.35); margin-bottom: 12px;
  }
  .ico.purple { background: rgba(135,61,255,.15); border-color: rgba(135,61,255,.45); }
  .ico.gold { background: rgba(212,175,55,.15); border-color: rgba(212,175,55,.5); }
  .ico.green { background: rgba(34,197,94,.14); border-color: rgba(34,197,94,.45); }
  .label { font-size: 13px; color: var(--muted); }
  .val { font-size: 28px; font-weight: 800; margin-top: 4px; }
  .sub { font-size: 12px; color: var(--muted); margin-top: 6px; }
  .warn {
    background: rgba(245,158,11,.1); border: 1px solid rgba(245,158,11,.5); border-radius: 18px;
    padding: 16px; margin: 0 16px 14px;
  }
  .warn b { color: var(--warn); }
  .warn p { margin: 4px 0 10px; font-size: 13px; color: #fcd58a; }
  .sec { padding: 4px 16px 10px; font-size: 17px; font-weight: 800; margin: 8px 0 2px; }
  .box h3 { margin: 0 0 6px; font-size: 16px; }
  label { display: block; font-size: 13px; color: var(--muted); margin: 12px 0 6px; }
  input, select, textarea {
    width: 100%; padding: 12px; border-radius: 12px; border: 1px solid rgba(22,139,255,.35);
    background: #0a1222; color: var(--white); font-size: 15px; font-family: inherit;
  }
  input:focus, select:focus, textarea:focus { outline: none; border-color: var(--cyan); box-shadow: 0 0 12px rgba(0,200,255,.35); }
  .btn {
    width: 100%; border: 0; border-radius: 14px; padding: 14px; margin-top: 12px;
    background: linear-gradient(90deg, var(--blue), var(--purple)); color: var(--white);
    font-weight: 700; font-size: 15px; box-shadow: 0 0 16px rgba(22,139,255,.35);
  }
  .btn2 {
    width: 100%; border: 1px solid rgba(0,200,255,.4); border-radius: 14px; padding: 12px; margin-top: 8px;
    background: transparent; color: var(--white); font-weight: 700; font-size: 14px;
  }
  .small { width: auto; padding: 9px 14px; margin-top: 8px; }
  .ok { color: var(--ok); font-weight: 700; }
  .bad { color: var(--err); font-weight: 700; }
  .muted { font-size: 13px; color: var(--muted); }
  code {
    word-break: break-all; background: rgba(0,200,255,.1); border: 1px solid rgba(0,200,255,.3);
    color: var(--cyan); padding: 3px 7px; border-radius: 8px; font-size: 13px; display: inline-block;
  }
  .addr {
    background: #0a1222; border: 1px solid rgba(212,175,55,.4); border-radius: 12px;
    padding: 12px; margin: 6px 0 14px; word-break: break-all; font-size: 13px; color: #f3e3a6;
  }
  .nav {
    position: fixed; bottom: 0; left: 0; right: 0; display: flex;
    background: rgba(16,24,42,.95); border-top: 1px solid rgba(0,200,255,.35);
    box-shadow: 0 -6px 24px rgba(0,200,255,.12);
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .nav button { flex: 1; border: 0; background: none; padding: 10px 4px 12px; font-size: 12px; color: var(--muted); }
  .nav button span { display: block; font-size: 20px; margin-bottom: 2px; }
  .nav button.on { color: var(--cyan); font-weight: 700; text-shadow: 0 0 10px rgba(0,200,255,.6); }
  .hidden { display: none !important; }
  #diag { display: none; background: rgba(239,68,68,.15); border: 1px solid var(--err); color: #fecaca; padding: 12px 16px; margin: 12px 16px; border-radius: 14px; font-size: 13px; word-break: break-word; }
  #ad-screen {
    position: fixed; inset: 0; z-index: 99; background: var(--bg);
    display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  #ad-screen.gone { display: none; }
  .ad-box { width: 100%; max-width: 360px; text-align: center; }
  .ad-tag { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); margin-bottom: 10px; }
  .ad-visual {
    height: 200px; border-radius: 22px; padding: 20px; box-sizing: border-box;
    background: linear-gradient(160deg, #0b1f3f, var(--purple));
    border: 1px solid rgba(0,200,255,.5); box-shadow: 0 0 30px rgba(0,200,255,.3);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
  }
  .ad-title { font-size: 22px; font-weight: 800; }
  .ad-sub { font-size: 13px; color: var(--muted); margin-top: 6px; }
  .ad-logo { margin-top: 22px; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 800; color: var(--gold); }
</style>
</head>
<body>

<div id="ad-screen" class="hidden"></div>

<div id="diag"></div>

<div class="top">
  <span class="brand"><span class="coin">A</span><span>Ads Network</span></span>
  <span>
    <span class="hi" id="hi"></span>
    <button class="adm hidden" id="admin-btn" data-go="admin">Admin</button>
  </span>
</div>

<div class="modes">
  <button class="mode on" data-mode="publisher">Publisher</button>
  <button class="mode" data-mode="advertiser">Advertiser</button>
</div>

<section id="v-dash" class="view"></section>

<section id="v-monetize" class="view hidden">
  <div class="box">
    <h3>Add your bot</h3>
    <p class="muted">Publishers earn for every verified view. Put the verification code in your bot's About text, then tap Verify.</p>
    <label>Your bot username</label>
    <input id="p-bot" placeholder="@yourbot">
    <button class="btn" id="btn-code">Get verification code</button>
    <button class="btn2" id="btn-verify">Verify</button>
    <button class="btn2" id="btn-rotate">New SDK key</button>
    <div id="p-msg" class="muted" style="margin-top:10px"></div>
  </div>
  <div class="sec">Your bots</div>
  <div id="p-list"></div>

  <div class="box">
    <h3>Register a channel</h3>
    <p class="muted">Channels need at least 200 members. Add the bot as an administrator of your channel first. The member count is what Telegram reports and does not prove that every subscriber is genuine.</p>
    <label>Channel username</label>
    <input id="ch-name" placeholder="@yourchannel">
    <button class="btn" id="btn-chcode">Get verification code</button>
    <button class="btn2" id="btn-chverify">Verify and submit</button>
    <div id="ch-msg" class="muted" style="margin-top:10px"></div>
  </div>
  <div class="sec">Your channels</div>
  <div id="ch-list"></div>
</section>

<section id="v-withdraw" class="view hidden">
  <div class="box">
    <div class="ico gold">💵</div>
    <div class="label">Available balance</div>
    <div class="val" id="w-avail">--</div>
    <div class="sub" id="w-pend"></div>
  </div>
  <div class="box">
    <h3>Request withdrawal</h3>
    <label>Amount (USDT, minimum 10)</label>
    <input id="w-amount" type="number" step="0.01">
    <label>Method</label>
    <select id="w-method">
      <option value="usdt_bep20">USDT (BEP20), no fee</option>
      <option value="btc">Bitcoin, 2 USDT fee</option>
    </select>
    <label>Wallet address</label>
    <input id="w-address">
    <button class="btn" id="btn-withdraw">Request withdrawal</button>
    <p class="muted">Withdrawals are reviewed by an admin before payment.</p>
  </div>
  <div class="sec">History</div>
  <div id="w-list"></div>
</section>

<section id="v-create" class="view hidden">
  <div class="box">
    <h3>New campaign</h3>
    <label>Type</label>
    <select id="c-type">
      <option value="view">Views</option>
      <option value="channel_join">Channel subscribers</option>
      <option value="bot_start">Bot start</option>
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
    <button class="btn" id="btn-campaign">Submit for approval</button>
    <p class="muted">The budget is reserved from your ad balance. An admin approves the campaign before it goes live.</p>
  </div>
</section>

<section id="v-deposit" class="view hidden">
  <div class="box">
    <div class="ico blue">💰</div>
    <div class="label">Ad balance</div>
    <div class="val" id="d-bal">--</div>
    <div class="sub">Available for campaign spend</div>
  </div>
  <div class="box">
    <h3>Add funds</h3>
    <p class="muted">Minimum deposit 50 USDT. Send the payment to one of the addresses below, then contact @vinicius001jr with your Telegram ID and the transaction hash. An admin credits your balance after checking it.</p>
    <div class="label">USDT (BEP20)</div>
    <div class="addr" id="dep-bep">--</div>
    <div class="label">Bitcoin</div>
    <div class="addr" id="dep-btc">--</div>
  </div>
</section>

<section id="v-faq" class="view hidden">
  <div class="box"><h3>How do I earn?</h3><p class="muted">Add your bot, put the verification code in its About text, then verify. Your SDK key lets your bot show ads and pays 0.75 USDT per 1000 views. Channels with at least 200 members can also be registered for review.</p></div>
  <div class="box"><h3>When can I withdraw?</h3><p class="muted">Earnings are locked for 7 days, then move to your available balance. Minimum withdrawal is 10 USDT.</p></div>
  <div class="box"><h3>How do campaigns work?</h3><p class="muted">Advertisers pick a type and a budget. An admin approves the campaign, then it is shown to publisher bots.</p></div>
  <div class="box"><h3>Need help?</h3><p class="muted">Contact @vinicius001jr on Telegram.</p></div>
</section>

<section id="v-admin" class="view hidden">
  <div class="box">
    <h3>Credit a deposit</h3>
    <label>User ID</label>
    <input id="d-uid" type="number">
    <label>Amount (USDT, minimum 50)</label>
    <input id="d-amount" type="number" step="0.01">
    <label>Transaction hash</label>
    <input id="d-tx">
    <button class="btn" id="btn-credit">Credit</button>
  </div>

  <div class="sec">Reward rates (USDT)</div>
  <div class="box">
    <label>Publisher receives per 1000 views (max 15)</label>
    <input id="r-pub" type="number" step="0.01">
    <label>Publisher receives per valid click</label>
    <input id="r-click" type="number" step="0.01">
    <label>Advertiser pays per valid click (must be at least the publisher amount)</label>
    <input id="r-cost" type="number" step="0.01">
    <label>Click rewards</label>
    <select id="r-on">
      <option value="0">Off</option>
      <option value="1">On</option>
    </select>
    <label>Minimum channel members</label>
    <input id="r-min" type="number" step="1">
    <button class="btn" id="btn-rates">Save rates</button>
    <p class="muted">Rates apply to new events only. Past earnings are not changed.</p>
  </div>

  <div class="sec">Channel applications</div>
  <div id="a-channels"></div>
  <div class="sec">Campaigns</div>
  <div id="a-campaigns"></div>
  <div class="sec">Withdrawals</div>
  <div id="a-withdrawals"></div>
</section>

<nav class="nav" id="nav"></nav>

<script>
window.addEventListener("error", function (e) {
  var d = document.getElementById("diag");
  d.style.display = "block";
  d.textContent = "Page error: " + (e.message || "unknown") + " (line " + (e.lineno || "?") + ")";
});
window.addEventListener("unhandledrejection", function (e) {
  var d = document.getElementById("diag");
  d.style.display = "block";
  d.textContent = "Request error: " + (e.reason && e.reason.message ? e.reason.message : String(e.reason));
});
</script>

<script>
const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }
let ME = {};
let MODE = "publisher";
let memDevice = null;
const M = 1000000;
const TYPE_NAMES = { view: "Views", channel_join: "Channel subscribers", bot_start: "Bot start" };
const RATE_TEXT = {
  view: "15 USDT per 1000 views. Shown to users as sponsored ads.",
  channel_join: "15 USDT per 1000 subscribers. Pending verification before it is served.",
  bot_start: "20 USDT per 1000 bot starts. Pending verification before it is served."
};
const NAV = {
  publisher: [["dash", "🏠", "Home"], ["monetize", "📺", "Monetize"], ["withdraw", "💸", "Withdraw"], ["faq", "❔", "FAQ"]],
  advertiser: [["dash", "🏠", "Home"], ["create", "📣", "Campaign"], ["deposit", "💰", "Deposit"], ["faq", "❔", "FAQ"]]
};

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}
function fm(micro) { return (Number(micro || 0) / M).toFixed(2); }
function alertMsg(m) { if (tg) { tg.showAlert(m); } else { alert(m); } }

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
  $("hi").textContent = "Hi, " + ME.first_name;
  $("admin-btn").classList.toggle("hidden", !ME.is_admin);
}

function setMode(m) {
  MODE = m;
  document.querySelectorAll(".mode").forEach(function (b) {
    b.classList.toggle("on", b.dataset.mode === m);
  });
  renderNav();
  showView("dash");
}

function renderNav() {
  $("nav").innerHTML = NAV[MODE].map(function (n) {
    return '<button data-v="' + n[0] + '"><span>' + n[1] + '</span>' + n[2] + '</button>';
  }).join("");
}

function showView(v) {
  document.querySelectorAll(".view").forEach(function (s) {
    s.classList.toggle("hidden", s.id !== "v-" + v);
  });
  document.querySelectorAll("#nav button").forEach(function (b) {
    b.classList.toggle("on", b.dataset.v === v);
  });
  if (v === "dash") loadDash();
  if (v === "monetize") loadMonetize();
  if (v === "withdraw") loadWithdraw();
  if (v === "create") showRate();
  if (v === "deposit") loadDeposit();
  if (v === "admin") loadAdmin(true);
}

async function loadDash() {
  const s = await api("/api/stats");
  let html = "";
  if (MODE === "publisher") {
    html += '<div class="hero"><span class="badge">Publisher command center</span>' +
      '<h1>Grow, monetize, withdraw.</h1>' +
      '<p>Your bots, channels, earnings, and withdrawals in one place.</p>' +
      '<button class="cta" data-go="monetize">Monetize more</button></div>';
    html += '<div class="box"><div class="ico gold">💵</div><div class="label">Available balance</div>' +
      '<div class="val">$' + fm(ME.available_micro) + '</div>' +
      '<div class="sub">' + (ME.pending_micro > 0 ? 'Pending $' + fm(ME.pending_micro) + ' (locked ' + ME.hold_days + ' days)' : 'Ready to withdraw') + '</div></div>';
    html += '<div class="grid">' +
      stat("ico", "📺", "Monetized bots", s.publisher_bots) +
      stat("ico purple", "👁", "Views served", s.publisher_views) +
      stat("ico gold", "⏱", "Lifetime withdrawn", "$" + fm(s.lifetime_withdrawn_micro)) +
      stat("ico green", "⏳", "Pending", "$" + fm(ME.pending_micro)) +
      '</div>';
  } else {
    html += '<div class="hero"><span class="badge">Advertiser command center</span>' +
      '<h1>Launch campaigns with confidence.</h1>' +
      '<p>Track budget, reach, and campaign performance across Telegram.</p>' +
      '<button class="cta" data-go="create">Create campaign</button></div>';
    if (ME.available_micro < 15 * M) {
      html += '<div class="warn"><b>Your ad balance is low</b>' +
        '<p>Deposit funds to keep campaigns running.</p>' +
        '<button class="btn small" data-go="deposit">Deposit</button></div>';
    }
    html += '<div class="box"><div class="ico gold">💼</div><div class="label">Ad balance</div>' +
      '<div class="val">$' + fm(ME.available_micro) + '</div>' +
      '<div class="sub">Available for campaign spend</div></div>';
    html += '<div class="grid">' +
      stat("ico", "⚡", "Total campaigns", s.campaigns) +
      stat("ico purple", "👁", "Total views", s.advertiser_views) +
      stat("ico gold", "📈", "Total spent", "$" + fm(s.advertiser_spent_micro)) +
      stat("ico green", "🛡", "Trust level", "New") +
      '</div>';
    const list = await api("/api/campaigns/mine");
    html += '<div class="sec">My campaigns</div>';
    html += list.length ? list.map(campCardAdv).join("") : '<p class="muted" style="padding:0 16px">No campaigns yet.</p>';
  }
  $("v-dash").innerHTML = html;
}

function stat(cls, icon, label, value) {
  return '<div class="box"><div class="' + cls + '">' + icon + '</div>' +
    '<div class="label">' + label + '</div><div class="val" style="font-size:22px">' + esc(value) + '</div></div>';
}

function campCardAdv(c) {
  return '<div class="box"><h3>#' + c.id + ' ' + esc(c.title) + '</h3><div class="muted">' +
    esc(TYPE_NAMES[c.ad_type] || c.ad_type) + ' · ' + esc(c.target) + ' · ' + esc(c.countries) +
    '<br>Spent $' + fm(c.spent_micro) + ' of $' + fm(c.budget_micro) +
    '<br>Status: <b>' + esc(c.status) + '</b></div></div>';
}

function botInput() { return $("p-bot").value.trim(); }

async function loadMonetize() {
  const list = await api("/api/publishers");
  $("p-list").innerHTML = list.length ? list.map(function (p) {
    const status = p.verified
      ? '<span class="ok">Verified</span> · ' + p.views + ' views'
      : 'Not verified. Code: <code>' + esc(p.verify_code) + '</code>';
    return '<div class="box"><h3>' + esc(p.bot_username) + '</h3><div class="muted">' + status + '</div></div>';
  }).join("") : '<p class="muted" style="padding:0 16px">No bots yet.</p>';
  await loadChannels();
}

async function pubCode() {
  try {
    const r = await api("/api/publisher/add", { bot: botInput() });
    $("p-msg").innerHTML = "Put this code in your bot About text: <code>" + esc(r.code) +
      "</code><br>Then tap Verify.";
    loadMonetize();
  } catch (e) { alertMsg(e.message); }
}

async function pubVerify() {
  try {
    const r = await api("/api/publisher/verify", { bot: botInput() });
    $("p-msg").innerHTML = r.key
      ? "Verified. Your SDK key (shown once, save it now): <code>" + esc(r.key) + "</code>"
      : "This bot is already verified.";
    loadMonetize();
  } catch (e) { alertMsg(e.message); }
}

async function pubRotate() {
  try {
    const r = await api("/api/publisher/rotate", { bot: botInput() });
    $("p-msg").innerHTML = "New key (the old key stops working now): <code>" + esc(r.key) + "</code>";
  } catch (e) { alertMsg(e.message); }
}

async function loadChannels() {
  const list = await api("/api/channels/mine");
  $("ch-list").innerHTML = list.length ? list.map(function (c) {
    let st;
    if (c.status === "approved") st = '<span class="ok">Approved</span>';
    else if (c.status === "rejected") st = '<span class="bad">Rejected</span>: ' + esc(c.reject_reason);
    else if (c.status === "unverified") st = 'Not verified yet. Code: <code>' + esc(c.verify_code) + '</code>';
    else st = 'Waiting for admin review';
    return '<div class="box"><h3>' + esc(c.chat) + '</h3><div class="muted">' + esc(c.title) +
      ' · ' + c.members + ' members<br>' + st + '</div></div>';
  }).join("") : '<p class="muted" style="padding:0 16px">No channels yet.</p>';
}

async function chCode() {
  try {
    const r = await api("/api/channel/add", { chat: $("ch-name").value });
    $("ch-msg").innerHTML = "Add this code to your channel description: <code>" + esc(r.code) +
      "</code><br>Then tap Verify and submit.";
    loadChannels();
  } catch (e) { alertMsg(e.message); }
}

async function chVerify() {
  try {
    const r = await api("/api/channel/verify", { chat: $("ch-name").value });
    $("ch-msg").innerHTML = r.status === "approved"
      ? "This channel is already approved."
      : "Submitted. An admin will review it.";
    loadChannels();
  } catch (e) { alertMsg(e.message); }
}

async function loadWithdraw() {
  $("w-avail").textContent = "$" + fm(ME.available_micro);
  $("w-pend").textContent = ME.pending_micro > 0
    ? "Pending $" + fm(ME.pending_micro) + ". Becomes available " + ME.hold_days + " days after each view."
    : "No pending earnings.";
  const list = await api("/api/withdrawals");
  $("w-list").innerHTML = list.length ? list.map(function (w) {
    return '<div class="box"><div class="muted">' + esc(w.method) + ' · $' + fm(w.amount_micro) +
      ' · fee $' + fm(w.fee_micro) + '<br>Status: <b>' + esc(w.status) + '</b>' +
      (w.tx ? '<br>tx ' + esc(w.tx) : '') + '</div></div>';
  }).join("") : '<p class="muted" style="padding:0 16px">No withdrawals yet.</p>';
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
    loadWithdraw();
  } catch (e) { alertMsg(e.message); }
}

function showRate() { $("c-rate").textContent = RATE_TEXT[$("c-type").value] || ""; }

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
    showView("dash");
  } catch (e) { alertMsg(e.message); }
}

function loadDeposit() {
  $("d-bal").textContent = "$" + fm(ME.available_micro);
  $("dep-bep").textContent = ME.deposit_bep20 || "Not set yet";
  $("dep-btc").textContent = ME.deposit_btc || "Not set yet";
}

function campCard(c) {
  let btns = "";
  if (c.status === "pending") {
    btns = '<button class="btn small" data-camp="' + c.id + '" data-act="approve">Approve</button> ' +
           '<button class="btn2 small" data-camp="' + c.id + '" data-act="reject">Reject and refund</button>';
  } else if (c.status === "active") {
    btns = '<button class="btn2 small" data-camp="' + c.id + '" data-act="pause">Pause</button> ' +
           '<button class="btn2 small" data-camp="' + c.id + '" data-act="close">Close and refund</button>';
  } else if (c.status === "paused") {
    btns = '<button class="btn small" data-camp="' + c.id + '" data-act="resume">Resume</button> ' +
           '<button class="btn2 small" data-camp="' + c.id + '" data-act="close">Close and refund</button>';
  }
  return '<div class="box"><h3>#' + c.id + ' ' + esc(c.title) + '</h3><div class="muted">' +
    esc(TYPE_NAMES[c.ad_type] || c.ad_type) + ' · ' + esc(c.target) + ' · ' + esc(c.countries) +
    '<br>Price $' + fm(c.cpm_micro) + ' per 1000 · Budget $' + fm(c.budget_micro) + ' · Spent $' + fm(c.spent_micro) +
    '<br>Advertiser ' + c.advertiser + ' · Status: <b>' + esc(c.status) + '</b></div>' + btns + '</div>';
}

function chCardAdmin(c) {
  const btns = c.status === "pending"
    ? '<input id="rj' + c.id + '" placeholder="Rejection reason (needed to reject)" style="margin-top:8px">' +
      '<button class="btn small" data-ch="' + c.id + '" data-act="approve">Approve</button> ' +
      '<button class="btn2 small" data-ch="' + c.id + '" data-act="reject">Reject</button>'
    : "";
  return '<div class="box"><h3>' + esc(c.chat) + '</h3><div class="muted">' + esc(c.title) + ' · ' +
    c.members + ' members · Owner ' + c.owner + '<br>Status: <b>' + esc(c.status) + '</b>' +
    (c.reject_reason ? '<br>Reason: ' + esc(c.reject_reason) : '') + '</div>' + btns + '</div>';
}

function wdCard(w) {
  const actions = w.status === "pending"
    ? '<input id="tx' + w.id + '" placeholder="Transaction hash" style="margin-top:8px">' +
      '<button class="btn small" data-wd="' + w.id + '" data-act="paid">Mark paid</button> ' +
      '<button class="btn2 small" data-wd="' + w.id + '" data-act="reject">Reject and refund</button>'
    : "";
  return '<div class="box"><h3>#' + w.id + ' ' + esc(w.method) + '</h3><div class="muted">User ' +
    w.user_id + ' · Requested $' + fm(w.amount_micro) + ' · Fee $' + fm(w.fee_micro) +
    ' · Net to send $' + fm(w.amount_micro - w.fee_micro) + '<br>' + esc(w.address) +
    '<br>Status: <b>' + esc(w.status) + '</b>' + (w.tx ? ' · tx ' + esc(w.tx) : '') + '</div>' + actions + '</div>';
}

async function loadAdmin(fillRates) {
  const d = await api("/api/admin/overview");
  $("a-channels").innerHTML = d.channels.length ? d.channels.map(chCardAdmin).join("")
    : '<p class="muted" style="padding:0 16px">No channel applications.</p>';
  $("a-campaigns").innerHTML = d.campaigns.length ? d.campaigns.map(campCard).join("")
    : '<p class="muted" style="padding:0 16px">No campaigns.</p>';
  $("a-withdrawals").innerHTML = d.withdrawals.length ? d.withdrawals.map(wdCard).join("")
    : '<p class="muted" style="padding:0 16px">No withdrawals.</p>';
  if (fillRates) {
    $("r-pub").value = d.config.pub;
    $("r-click").value = d.config.click_pay;
    $("r-cost").value = d.config.click_cost;
    $("r-on").value = String(d.config.click_enabled);
    $("r-min").value = d.config.min_members;
  }
}

async function saveRates() {
  try {
    await api("/api/admin/config", {
      pub_cpm: $("r-pub").value,
      click_pay: $("r-click").value,
      click_cost: $("r-cost").value,
      min_members: $("r-min").value,
      click_enabled: $("r-on").value === "1"
    });
    alertMsg("Rates saved. They apply to new events only.");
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

document.addEventListener("click", async function (e) {
  const t = e.target;

  const mode = t.closest("[data-mode]");
  if (mode) { setMode(mode.dataset.mode); return; }

  const nav = t.closest("#nav [data-v]");
  if (nav) { showView(nav.dataset.v); return; }

  const go = t.closest("[data-go]");
  if (go) { showView(go.dataset.go); return; }

  if (t.closest("#btn-code")) { return pubCode(); }
  if (t.closest("#btn-verify")) { return pubVerify(); }
  if (t.closest("#btn-rotate")) { return pubRotate(); }
  if (t.closest("#btn-chcode")) { return chCode(); }
  if (t.closest("#btn-chverify")) { return chVerify(); }
  if (t.closest("#btn-withdraw")) { return withdraw(); }
  if (t.closest("#btn-campaign")) { return createCampaign(); }
  if (t.closest("#btn-credit")) { return adminDeposit(); }
  if (t.closest("#btn-rates")) { return saveRates(); }

  const ch = t.closest("[data-ch]");
  if (ch) {
    try {
      const id = Number(ch.dataset.ch);
      const reason = $("rj" + id) ? $("rj" + id).value : "";
      await api("/api/admin/channel", { id: id, action: ch.dataset.act, reason: reason });
      loadAdmin(false);
    } catch (err) { alertMsg(err.message); }
    return;
  }

  const camp = t.closest("[data-camp]");
  if (camp) {
    try {
      await api("/api/admin/campaign", { id: Number(camp.dataset.camp), action: camp.dataset.act });
      loadAdmin(false);
    } catch (err) { alertMsg(err.message); }
    return;
  }

  const wd = t.closest("[data-wd]");
  if (wd) {
    try {
      const id = Number(wd.dataset.wd);
      const tx = wd.dataset.act === "paid" ? $("tx" + id).value : "";
      await api("/api/admin/withdrawal", { id: id, action: wd.dataset.act, tx: tx });
      loadAdmin(false);
    } catch (err) { alertMsg(err.message); }
    return;
  }
});

document.getElementById("c-type").addEventListener("change", showRate);

loadMe()
  .then(function () { renderNav(); showView("dash"); })
  .catch(function (e) { alertMsg(e.message); });
</script>
</body>
</html>`;

const enc = new TextEncoder();
const M = 1000000;
const MIN_BUDGET = 15 * M;
const MIN_DEPOSIT = 50 * M;
const MIN_WITHDRAW = 10 * M;
const BTC_FEE = 2 * M;
const HOLD_SECONDS = 7 * 86400;
const MAX_AUTH_AGE = 86400;

const RATES = {
  view: 15 * M,
  channel_join: 15 * M,
  bot_start: 20 * M,
};

const CONFIG_DEFAULTS = {
  pub_cpm_micro: "750000",
  click_micro: "0",
  click_cost_micro: "0",
  click_enabled: "0",
  min_channel_members: "200",
};

class Problem extends Error {
  constructor(msg, status = 400) { super(msg); this.status = status; }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
}

function now() { return Math.floor(Date.now() / 1000); }
function today() { return new Date().toISOString().slice(0, 10); }
function isoDaysAgo(n) { return new Date(Date.now() - n * 86400000).toISOString().slice(0, 10); }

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

async function getConfig(db) {
  const { results } = await db.prepare("SELECT key, value FROM platform_config").all();
  const c = { ...CONFIG_DEFAULTS };
  for (const r of results) c[r.key] = r.value;
  return {
    pubCpm: Number(c.pub_cpm_micro),
    pubView: Math.floor(Number(c.pub_cpm_micro) / 1000),
    clickPay: Number(c.click_micro),
    clickCost: Number(c.click_cost_micro),
    clickEnabled: c.click_enabled === "1",
    minMembers: Number(c.min_channel_members),
  };
}

async function tgApi(env, method, params) {
  const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params || {}),
  });
  return r.json();
}

async function notify(env, uid, text) {
  try { await tgApi(env, "sendMessage", { chat_id: uid, text: text }); } catch (e) {}
}

function normBot(raw) {
  const s = String(raw || "").trim().replace(/^@/, "");
  if (!/^[A-Za-z0-9_]{5,32}$/.test(s) || !/bot$/i.test(s)) {
    throw new Problem("Enter your bot username, like @mybot.");
  }
  return "@" + s;
}

function normChannel(raw) {
  const s = String(raw || "").trim().replace(/^@/, "");
  if (!/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(s) || /bot$/i.test(s)) {
    throw new Problem("Enter the channel username, like @mychannel.");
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

async function signClick(env, cid, pid, vkey, day) {
  const sig = (await hmacHex(env.BOT_TOKEN, "click|" + [cid, pid, vkey, day].join("|"))).slice(0, 40);
  return [cid, pid, vkey, day, sig].join(".");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/") {
        return new Response(PAGE, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname.startsWith("/r/") && request.method === "GET") return await clickRoute(url, env);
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

async function sdkAd(url, env) {
  const db = env.DB;
  const pub = await publisherByKey(db, url.searchParams.get("key"));
  if (!pub) throw new Problem("Invalid publisher key.", 401);
  const viewer = (url.searchParams.get("viewer") || "").slice(0, 64);
  if (!viewer) throw new Problem("Missing viewer.");
  const country = (url.searchParams.get("country") || "XX").toUpperCase().slice(0, 2);
  const day = today();
  const vkey = await sha256Hex(pub.id + ":" + viewer);

  const ad = await db.prepare(
    "SELECT c.id, c.ad_type, c.target, c.title, c.body, c.image, c.cpm_micro FROM campaigns c " +
    "WHERE c.status='active' AND c.ad_type='view' " +
    "AND c.spent_micro + (c.cpm_micro/1000) <= c.budget_micro " +
    "AND (c.countries='ALL' OR instr(',' || c.countries || ',', ',' || ? || ',') > 0) " +
    "AND NOT EXISTS (SELECT 1 FROM impressions i WHERE i.ad_id=c.id AND i.viewer_key=? AND i.day=?) " +
    "AND (SELECT COALESCE(SUM(i2.cost_micro),0) FROM impressions i2 WHERE i2.ad_id=c.id AND i2.day=?) " +
    "+ (SELECT COALESCE(SUM(k.cost_micro),0) FROM clicks k WHERE k.campaign_id=c.id AND k.day=?) " +
    "+ (c.cpm_micro/1000) <= c.daily_micro " +
    "ORDER BY RANDOM() LIMIT 1"
  ).bind(country, vkey, day, day, day).first();

  if (!ad) return json({ ad: null });

  const token = await hmacHex(env.BOT_TOKEN, ad.id + "|" + pub.id + "|" + viewer + "|" + day);
  const link = url.origin + "/r/" + (await signClick(env, ad.id, pub.id, vkey, day));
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

  const cf = await getConfig(db);
  const cost = Math.floor(camp.cpm_micro / 1000);
  const vkey = await sha256Hex(pub.id + ":" + viewer);
  const seen = await db.prepare("SELECT 1 FROM impressions WHERE ad_id=? AND viewer_key=? AND day=?")
    .bind(adId, vkey, day).first();
  if (seen) return json({ counted: false, reason: "already" });

  try {
    const res = await db.batch([
      db.prepare(
        "UPDATE campaigns SET spent_micro = spent_micro + ? WHERE id=? AND status='active' " +
        "AND spent_micro + ? <= budget_micro " +
        "AND (SELECT COALESCE(SUM(cost_micro),0) FROM impressions WHERE ad_id=? AND day=?) " +
        "+ (SELECT COALESCE(SUM(cost_micro),0) FROM clicks WHERE campaign_id=? AND day=?) + ? <= daily_micro"
      ).bind(cost, adId, cost, adId, day, adId, day, cost),
      db.prepare(
        "INSERT INTO impressions (ad_id, viewer_key, day, publisher_id, cost_micro, created_at) " +
        "SELECT ?, ?, ?, ?, ?, ? WHERE changes()>0"
      ).bind(adId, vkey, day, pub.id, cost, now()),
      db.prepare(
        "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
        "SELECT ?, ?, 'earning', ?, ?, ? WHERE changes()>0"
      ).bind(pub.owner, cf.pubView, "earn:" + adId + ":" + vkey + ":" + day, now() + HOLD_SECONDS, now()),
    ]);
    return json({ counted: res[1].meta.changes === 1 });
  } catch (e) {
    if (/UNIQUE|constraint/i.test(String(e))) return json({ counted: false, reason: "already" });
    throw e;
  }
}

async function clickRoute(url, env) {
  const parts = url.pathname.slice(3).split(".");
  if (parts.length !== 5) return new Response("Invalid link.", { status: 400 });
  const [cid, pid, vkey, day, sig] = parts;
  const want = (await hmacHex(env.BOT_TOKEN, "click|" + [cid, pid, vkey, day].join("|"))).slice(0, 40);
  if (sig !== want) return new Response("Invalid link.", { status: 403 });

  const db = env.DB;
  const camp = await db.prepare("SELECT * FROM campaigns WHERE id=?").bind(Number(cid)).first();
  if (!camp) return new Response("Not found.", { status: 404 });
  const dest = "https://t.me/" + camp.target.slice(1);

  const pub = await db.prepare("SELECT id, owner FROM publishers WHERE id=? AND verified=1").bind(Number(pid)).first();
  if (!pub || camp.status !== "active" || day < isoDaysAgo(7) || day > today()) {
    return Response.redirect(dest, 302);
  }

  const dup = await db.prepare("SELECT 1 FROM clicks WHERE campaign_id=? AND publisher_id=? AND viewer_key=? AND day=?")
    .bind(camp.id, pub.id, vkey, day).first();
  if (dup) return Response.redirect(dest, 302);

  const cf = await getConfig(db);
  const cost = cf.clickEnabled ? cf.clickCost : 0;
  const pay = cf.clickEnabled ? cf.clickPay : 0;
  try {
    if (cost > 0) {
      const stmts = [
        db.prepare(
          "UPDATE campaigns SET spent_micro = spent_micro + ? WHERE id=? AND status='active' " +
          "AND spent_micro + ? <= budget_micro " +
          "AND (SELECT COALESCE(SUM(cost_micro),0) FROM impressions WHERE ad_id=? AND day=?) " +
          "+ (SELECT COALESCE(SUM(cost_micro),0) FROM clicks WHERE campaign_id=? AND day=?) + ? <= daily_micro"
        ).bind(cost, camp.id, cost, camp.id, day, camp.id, day, cost),
        db.prepare(
          "INSERT INTO clicks (campaign_id, publisher_id, viewer_key, day, cost_micro, created_at) " +
          "SELECT ?, ?, ?, ?, ?, ? WHERE changes()>0"
        ).bind(camp.id, pub.id, vkey, day, cost, now()),
      ];
      if (pay > 0) {
        stmts.push(db.prepare(
          "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) " +
          "SELECT ?, ?, 'earning', ?, ?, ? WHERE changes()>0"
        ).bind(pub.owner, pay, "click:" + camp.id + ":" + vkey + ":" + day, now() + HOLD_SECONDS, now()));
      }
      await db.batch(stmts);
    } else {
      await db.prepare(
        "INSERT INTO clicks (campaign_id, publisher_id, viewer_key, day, cost_micro, created_at) VALUES (?,?,?,?,0,?)"
      ).bind(camp.id, pub.id, vkey, day, now()).run();
    }
  } catch (e) {
    if (!/UNIQUE|constraint/i.test(String(e))) throw e;
  }
  return Response.redirect(dest, 302);
}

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
  if (m === "GET" && p === "/api/stats") return statsRoute(db, user);
  if (m === "GET" && p === "/api/publishers") return publisherList(db, user);
  if (m === "POST" && p === "/api/publisher/add") return publisherAdd(await body(request), db, user);
  if (m === "POST" && p === "/api/publisher/verify") return publisherVerify(await body(request), db, user);
  if (m === "POST" && p === "/api/publisher/rotate") return publisherRotate(await body(request), db, user);
  if (m === "GET" && p === "/api/channels/mine") return channelList(db, user);
  if (m === "POST" && p === "/api/channel/add") return channelAdd(await body(request), env, db, user);
  if (m === "POST" && p === "/api/channel/verify") return channelVerify(await body(request), env, db, user);
  if (m === "GET" && p === "/api/campaigns/mine") return myCampaigns(db, user);
  if (m === "POST" && p === "/api/campaigns") return createCampaign(await body(request), db, user, device);
  if (m === "GET" && p === "/api/withdrawals") return myWithdrawals(db, user);
  if (m === "POST" && p === "/api/withdraw") return withdraw(await body(request), db, user);

  if (p.startsWith("/api/admin/")) {
    if (!isAdmin) throw new Problem("Admins only.", 403);
    return adminRoute(request, url, db, env);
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

async function statsRoute(db, user) {
  const bots = await db.prepare("SELECT COUNT(*) AS n FROM publishers WHERE owner=? AND verified=1")
    .bind(user.id).first();
  const pubViews = await db.prepare(
    "SELECT COUNT(*) AS n FROM impressions i JOIN publishers p ON p.id=i.publisher_id WHERE p.owner=?"
  ).bind(user.id).first();
  const adv = await db.prepare(
    "SELECT COUNT(*) AS n, COALESCE(SUM(spent_micro),0) AS spent FROM campaigns WHERE advertiser=?"
  ).bind(user.id).first();
  const advViews = await db.prepare(
    "SELECT COUNT(*) AS n FROM impressions i JOIN campaigns c ON c.id=i.ad_id WHERE c.advertiser=?"
  ).bind(user.id).first();
  const paid = await db.prepare(
    "SELECT COALESCE(SUM(amount_micro),0) AS s FROM withdrawals WHERE user_id=? AND status='paid'"
  ).bind(user.id).first();
  return json({
    publisher_bots: bots.n,
    publisher_views: pubViews.n,
    lifetime_withdrawn_micro: paid.s,
    campaigns: adv.n,
    advertiser_spent_micro: adv.spent,
    advertiser_views: advViews.n,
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

async function channelList(db, user) {
  const { results } = await db.prepare(
    "SELECT id, chat, title, members, status, verify_code, reject_reason FROM channels WHERE owner=? ORDER BY id DESC"
  ).bind(user.id).all();
  return json(results);
}

async function channelAdd(b, env, db, user) {
  const chat = normChannel(b.chat);
  const existing = await db.prepare("SELECT * FROM channels WHERE chat=?").bind(chat).first();
  if (existing) {
    if (existing.owner !== user.id) throw new Problem("This channel is registered to another account.", 409);
    return json({ chat, code: existing.verify_code, status: existing.status, members: existing.members });
  }

  const info = await tgApi(env, "getChat", { chat_id: chat });
  if (!info.ok) throw new Problem("Channel not found. Make it public, then try again.", 400);

  const botId = Number(env.BOT_TOKEN.split(":")[0]);
  const bm = await tgApi(env, "getChatMember", { chat_id: chat, user_id: botId });
  if (!bm.ok || !["administrator", "creator"].includes(bm.result.status)) {
    throw new Problem("Add the bot as an administrator of your channel first, then try again.", 400);
  }

  const cnt = await tgApi(env, "getChatMemberCount", { chat_id: chat });
  const members = cnt.ok ? Number(cnt.result) : 0;
  const cf = await getConfig(db);
  if (members < cf.minMembers) {
    throw new Problem("This channel has " + members + " members. The minimum is " + cf.minMembers + ".", 400);
  }

  const code = "ADSC-" + randomHex(4).toUpperCase();
  await db.prepare(
    "INSERT INTO channels (owner, chat, title, members, verify_code, status, created_at) VALUES (?,?,?,?,?,'unverified',?)"
  ).bind(user.id, chat, String(info.result.title || ""), members, code, now()).run();
  return json({ chat, code, status: "unverified", members });
}

async function channelVerify(b, env, db, user) {
  const chat = normChannel(b.chat);
  const row = await db.prepare("SELECT * FROM channels WHERE chat=? AND owner=?").bind(chat, user.id).first();
  if (!row) throw new Problem("Add your channel first.", 404);
  if (row.status === "approved") return json({ chat, status: "approved" });
  if (row.status === "pending") return json({ chat, status: "pending" });
  if (row.status === "rejected") throw new Problem("This channel was rejected: " + row.reject_reason, 400);

  const info = await tgApi(env, "getChat", { chat_id: chat });
  if (!info.ok) throw new Problem("Could not read the channel. Check the bot is still an administrator.", 400);
  const desc = String(info.result.description || "");
  if (desc.indexOf(row.verify_code) === -1) {
    throw new Problem("Code not found in the channel description. Put " + row.verify_code +
      " in it, wait a moment, then tap Verify.", 400);
  }

  await db.prepare("UPDATE channels SET status='pending', title=?, verified_at=? WHERE id=? AND status='unverified'")
    .bind(String(info.result.title || row.title || ""), now(), row.id).run();
  return json({ chat, status: "pending" });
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

  const cpm = RATES[adType];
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

async function adminRoute(request, url, db, env) {
  const p = url.pathname, m = request.method;
  if (m === "GET" && p === "/api/admin/overview") return adminOverview(db);
  if (m === "POST" && p === "/api/admin/campaign") return adminCampaign(await body(request), db);
  if (m === "POST" && p === "/api/admin/deposit") return adminDepositRoute(await body(request), db);
  if (m === "POST" && p === "/api/admin/withdrawal") return adminWithdrawal(await body(request), db);
  if (m === "POST" && p === "/api/admin/channel") return adminChannel(await body(request), env, db);
  if (m === "POST" && p === "/api/admin/config") return adminConfig(await body(request), db);
  return json({ error: "Not found" }, 404);
}

async function adminOverview(db) {
  const c = await db.prepare("SELECT * FROM campaigns ORDER BY (status='pending') DESC, id DESC LIMIT 100").all();
  const w = await db.prepare("SELECT * FROM withdrawals ORDER BY (status='pending') DESC, id DESC LIMIT 100").all();
  const ch = await db.prepare("SELECT * FROM channels ORDER BY (status='pending') DESC, id DESC LIMIT 100").all();
  const cf = await getConfig(db);
  return json({
    campaigns: c.results,
    withdrawals: w.results,
    channels: ch.results,
    config: {
      pub: cf.pubCpm / M,
      click_pay: cf.clickPay / M,
      click_cost: cf.clickCost / M,
      click_enabled: cf.clickEnabled ? 1 : 0,
      min_members: cf.minMembers,
    },
  });
}

async function adminCampaign(b, db) {
  const id = Number(b.id);
  const c = await db.prepare("SELECT * FROM campaigns WHERE id=?").bind(id).first();
  if (!c) throw new Problem("Campaign not found.", 404);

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

async function adminDepositRoute(b, db) {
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

async function adminChannel(b, env, db) {
  const id = Number(b.id);
  const row = await db.prepare("SELECT * FROM channels WHERE id=?").bind(id).first();
  if (!row) throw new Problem("Channel not found.", 404);
  if (row.status !== "pending") throw new Problem("Only pending channels can be reviewed.", 400);

  if (b.action === "approve") {
    await db.prepare("UPDATE channels SET status='approved', reject_reason=NULL, reviewed_at=? WHERE id=? AND status='pending'")
      .bind(now(), id).run();
    await notify(env, row.owner, "Your channel " + row.chat + " was approved for advertising.");
    return json({ ok: true });
  }
  if (b.action === "reject") {
    const reason = String(b.reason || "").trim().slice(0, 200);
    if (!reason) throw new Problem("Enter a rejection reason.");
    await db.prepare("UPDATE channels SET status='rejected', reject_reason=?, reviewed_at=? WHERE id=? AND status='pending'")
      .bind(reason, now(), id).run();
    await notify(env, row.owner, "Your channel " + row.chat + " was rejected. Reason: " + reason);
    return json({ ok: true });
  }
  throw new Problem("Unknown action.");
}

async function adminConfig(b, db) {
  const pub = Number(b.pub_cpm), click = Number(b.click_pay), cost = Number(b.click_cost);
  const min = Number(b.min_members);
  if (![pub, click, cost].every(v => isFinite(v) && v >= 0)) throw new Problem("Enter valid amounts.");
  if (!Number.isInteger(min) || min < 1) throw new Problem("Minimum members must be a whole number of at least 1.");
  if (pub > 15) throw new Problem("Publisher amount per 1000 views cannot exceed 15 USDT.");
  if (cost < click) throw new Problem("Advertiser click cost must be at least the publisher click amount.");

  const rows = [
    ["pub_cpm_micro", String(Math.round(pub * M))],
    ["click_micro", String(Math.round(click * M))],
    ["click_cost_micro", String(Math.round(cost * M))],
    ["click_enabled", b.click_enabled ? "1" : "0"],
    ["min_channel_members", String(min)],
  ];
  await db.batch(rows.map(([k, v]) =>
    db.prepare("INSERT OR REPLACE INTO platform_config (key, value) VALUES (?,?)").bind(k, v)
  ));
  return json({ ok: true });
}