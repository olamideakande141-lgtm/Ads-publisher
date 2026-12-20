const PAGE = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ads Network</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Roboto, system-ui, -apple-system, sans-serif; color: #fff; min-height: 100vh;
    background: radial-gradient(circle at 15% 0%, rgba(135,61,255,.22), transparent 40%),
      radial-gradient(circle at 90% 10%, rgba(0,200,255,.16), transparent 40%), #070B16; padding-bottom: 30px; }
  button { cursor: pointer; -webkit-tap-highlight-color: rgba(0,200,255,.25); }
  .top { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; gap: 12px; padding: 14px 16px;
    background: rgba(16,24,42,.92); border-bottom: 1px solid rgba(0,200,255,.3); }
  .ham { width: 42px; height: 42px; border-radius: 14px; border: 1px solid rgba(0,200,255,.45);
    background: rgba(0,200,255,.08); color: #00C8FF; font-size: 20px; }
  .ttl { font-size: 18px; font-weight: 800; flex: 1; }
  .hi { font-size: 12px; color: #AAB7CE; }
  .drawer { position: fixed; top: 0; bottom: 0; left: 0; width: 80%; max-width: 320px; z-index: 30; padding: 18px;
    display: flex; flex-direction: column; background: linear-gradient(180deg, #0a2a4d, #0b1f3f 55%, #070B16);
    border-right: 1px solid rgba(0,200,255,.4); transform: translateX(-105%); transition: transform .25s; overflow-y: auto; }
  .drawer.open { transform: none; }
  .dbg { position: fixed; inset: 0; z-index: 25; background: rgba(0,0,0,.6); opacity: 0; pointer-events: none; transition: opacity .25s; }
  .dbg.open { opacity: 1; pointer-events: auto; }
  .dcard { display: flex; gap: 12px; align-items: center; padding: 14px; margin-bottom: 18px; border-radius: 20px;
    border: 1px solid rgba(0,200,255,.35); background: rgba(255,255,255,.05); }
  .dlogo { width: 46px; height: 46px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
    font-size: 20px; background: linear-gradient(135deg, #168BFF, #00C8FF); box-shadow: 0 0 18px rgba(0,200,255,.5); }
  .dtitle { font-weight: 800; font-size: 17px; }
  .dsub { font-size: 11px; letter-spacing: .14em; color: #00C8FF; }
  .ditem { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px; margin-bottom: 6px; border: 0;
    border-radius: 16px; background: transparent; color: #fff; font-size: 15px; font-weight: 600; text-align: left; }
  .ditem.on { background: #fff; color: #0b5fb8; }
  .dico { width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center;
    background: rgba(255,255,255,.12); }
  .ditem.on .dico { background: #e8f2ff; }
  .dinfo { margin-top: auto; margin-bottom: 10px; font-size: 11px; color: #AAB7CE; line-height: 1.5;
    padding: 10px; border-radius: 12px; background: rgba(0,0,0,.25); word-break: break-word; }
  .dswitch { width: 100%; padding: 14px; border-radius: 16px; border: 1px solid rgba(0,200,255,.4);
    background: rgba(255,255,255,.08); color: #fff; font-weight: 700; font-size: 14px; }
  .hero { margin: 14px 16px; padding: 22px; border-radius: 26px; border: 1px solid rgba(0,200,255,.45);
    background: linear-gradient(160deg, #0b1f3f, #070B16 70%); box-shadow: 0 0 30px rgba(22,139,255,.25); }
  .badge-t { display: inline-block; border: 1px solid rgba(0,200,255,.5); border-radius: 999px; padding: 6px 12px;
    font-size: 11px; letter-spacing: .14em; font-weight: 700; text-transform: uppercase; color: #00C8FF; }
  .hero h1 { font-size: 26px; line-height: 1.15; margin: 14px 0 8px; }
  .hero p { font-size: 14px; color: #AAB7CE; margin: 0; line-height: 1.5; }
  .card { margin: 0 16px 12px; padding: 16px; border-radius: 22px; background: linear-gradient(160deg, rgba(19,30,51,.95), rgba(16,24,42,.95));
    border: 1px solid rgba(22,139,255,.28); box-shadow: 0 8px 24px rgba(0,0,0,.35); }
  .card h3 { margin: 0 0 6px; font-size: 16px; }
  .row { display: flex; gap: 12px; margin: 0 16px 12px; }
  .tile { flex: 1; padding: 14px; border-radius: 18px; background: rgba(19,30,51,.95); border: 1px solid rgba(22,139,255,.28); }
  .tile b { display: block; font-size: 22px; margin-top: 4px; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 0 16px 12px; }
  .grid2 .card { margin: 0; }
  .ico { width: 44px; height: 44px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
    font-size: 20px; background: rgba(0,200,255,.12); border: 1px solid rgba(0,200,255,.35); margin-bottom: 10px; }
  .gold { background: rgba(212,175,55,.15); border-color: rgba(212,175,55,.5); }
  .purple { background: rgba(135,61,255,.15); border-color: rgba(135,61,255,.45); }
  .green { background: rgba(34,197,94,.14); border-color: rgba(34,197,94,.45); }
  .label { font-size: 13px; color: #AAB7CE; }
  .val { font-size: 26px; font-weight: 800; margin-top: 4px; }
  .sub, .muted { font-size: 13px; color: #AAB7CE; }
  .sec { margin: 16px 16px 8px; font-size: 13px; letter-spacing: .12em; text-transform: uppercase; color: #AAB7CE; font-weight: 700; }
  .search { display: flex; gap: 10px; margin: 0 16px 14px; }
  .search input { flex: 1; }
  .search select { width: 120px; }
  .acard { display: flex; align-items: center; gap: 12px; margin: 0 16px 10px; padding: 14px; border-radius: 20px;
    background: rgba(19,30,51,.95); border: 1px solid rgba(22,139,255,.28); }
  .aico { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center;
    font-size: 22px; background: rgba(0,200,255,.12); border: 1px solid rgba(0,200,255,.35); flex-shrink: 0; }
  .ainfo { flex: 1; min-width: 0; }
  .atitle { font-weight: 800; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .asub { font-size: 12px; color: #00C8FF; margin-top: 2px; }
  .ameta { font-size: 12px; color: #AAB7CE; margin-top: 4px; }
  .pill { font-size: 11px; font-weight: 700; padding: 5px 9px; border-radius: 999px; white-space: nowrap; }
  .p-ok { background: rgba(34,197,94,.16); color: #4ade80; }
  .p-warn { background: rgba(245,158,11,.16); color: #fbbf24; }
  .p-bad { background: rgba(239,68,68,.16); color: #f87171; }
  .p-muted { background: rgba(170,183,206,.14); color: #AAB7CE; }
  .btn { width: 100%; border: 0; border-radius: 16px; padding: 14px; margin-top: 10px; color: #fff; font-weight: 700; font-size: 15px;
    background: linear-gradient(90deg, #168BFF, #873DFF); box-shadow: 0 0 16px rgba(22,139,255,.35); }
  .btn.cyan { background: linear-gradient(90deg, #168BFF, #00C8FF); }
  .btn.ghost { background: transparent; border: 1px solid rgba(0,200,255,.4); }
  .btn.sm { width: auto; display: inline-block; padding: 9px 14px; font-size: 13px; margin-top: 6px; }
  .cta { width: 100%; margin-top: 16px; border: 0; border-radius: 999px; padding: 15px; color: #fff; font-weight: 800;
    font-size: 14px; letter-spacing: .06em; text-transform: uppercase; background: linear-gradient(90deg, #168BFF, #00C8FF); }
  .plus { width: 46px; height: 46px; border: 0; border-radius: 16px; color: #fff; font-size: 26px; font-weight: 700;
    background: linear-gradient(135deg, #168BFF, #873DFF); box-shadow: 0 0 18px rgba(22,139,255,.5); }
  label { display: block; font-size: 13px; color: #AAB7CE; margin: 12px 0 6px; }
  input, select, textarea { width: 100%; padding: 12px; border-radius: 14px; border: 1px solid rgba(22,139,255,.35);
    background: #0a1222; color: #fff; font-size: 15px; font-family: inherit; }
  .box-read { padding: 12px; border-radius: 14px; border: 1px solid rgba(22,139,255,.3); background: #0a1222; color: #00C8FF;
    font-family: monospace; font-size: 14px; }
  code { display: inline-block; word-break: break-all; padding: 4px 8px; border-radius: 8px; color: #00C8FF;
    background: rgba(0,200,255,.1); border: 1px solid rgba(0,200,255,.3); }
  .addr { padding: 12px; margin: 6px 0 12px; border-radius: 14px; word-break: break-all; font-size: 13px; color: #f3e3a6;
    background: #0a1222; border: 1px solid rgba(212,175,55,.4); }
  .ok { color: #4ade80; font-weight: 700; }
  .bad { color: #f87171; font-weight: 700; }
  .seg { display: flex; background: rgba(255,255,255,.06); border-radius: 999px; padding: 4px; margin-top: 6px; }
  .seg button { flex: 1; border: 0; border-radius: 999px; padding: 10px; background: transparent; color: #AAB7CE; font-weight: 700; font-size: 14px; }
  .seg button.on { background: #fff; color: #0b5fb8; }
  .slots { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-top: 6px; }
  .slot { padding: 10px 0; border-radius: 12px; border: 1px solid rgba(22,139,255,.3); background: transparent; color: #AAB7CE; font-size: 13px; font-weight: 700; }
  .slot.on { background: linear-gradient(90deg, #168BFF, #00C8FF); color: #fff; border-color: transparent; }
  .toggle { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .switch { width: 54px; height: 30px; border-radius: 999px; border: 0; background: rgba(255,255,255,.15); position: relative; flex-shrink: 0; }
  .switch::after { content: ""; position: absolute; top: 4px; left: 4px; width: 22px; height: 22px; border-radius: 50%; background: #fff; transition: left .2s; }
  .switch.on { background: #22C55E; }
  .switch.on::after { left: 28px; }
  .region { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 14px; margin-top: 8px;
    border-radius: 18px; border: 1px solid rgba(22,139,255,.25); background: rgba(255,255,255,.03); color: #fff; text-align: left; }
  .region.on { border-color: #00C8FF; background: rgba(0,200,255,.1); }
  .region small { display: block; font-size: 11px; color: #AAB7CE; margin-top: 4px; letter-spacing: .04em; }
  .region .tick { color: #00C8FF; font-size: 18px; }
  .tabs { display: flex; gap: 8px; overflow-x: auto; padding: 0 16px 12px; }
  .tabs button { flex-shrink: 0; border: 1px solid rgba(22,139,255,.35); border-radius: 999px; padding: 9px 14px;
    background: transparent; color: #AAB7CE; font-weight: 700; font-size: 13px; }
  .tabs button.on { background: linear-gradient(90deg, #168BFF, #873DFF); color: #fff; border-color: transparent; }
  .warn { margin: 0 16px 12px; padding: 16px; border-radius: 18px; background: rgba(245,158,11,.1); border: 1px solid rgba(245,158,11,.5); }
  .warn b { color: #fbbf24; }
  .sbg { position: fixed; inset: 0; z-index: 40; background: rgba(0,0,0,.55); opacity: 0; pointer-events: none; transition: opacity .2s; }
  .sbg.open { opacity: 1; pointer-events: auto; }
  .sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: 41; padding: 20px 16px 28px; border-radius: 28px 28px 0 0;
    background: #10182A; border-top: 1px solid rgba(0,200,255,.4); transform: translateY(105%); transition: transform .25s; }
  .sheet.open { transform: none; }
  .optgrid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 14px; }
  .opt { border: 1px solid rgba(22,139,255,.3); border-radius: 18px; padding: 14px 8px; background: rgba(19,30,51,.95); color: #fff; text-align: center; }
  .opt .oi { font-size: 26px; margin-bottom: 6px; }
  .opt b { display: block; font-size: 14px; }
  .opt small { display: block; font-size: 11px; color: #AAB7CE; margin-top: 6px; line-height: 1.3; }
  .chat { min-height: 60px; max-height: 360px; overflow-y: auto; margin-bottom: 8px; }
  .bubble { padding: 10px 12px; border-radius: 16px; margin: 8px 0; font-size: 14px; line-height: 1.45; white-space: pre-wrap; }
  .bubble.me { background: linear-gradient(90deg, #168BFF, #873DFF); margin-left: 40px; }
  .bubble.bot { background: rgba(0,200,255,.1); border: 1px solid rgba(0,200,255,.3); margin-right: 40px; }
  .hidden { display: none !important; }
  #diag { display: none; margin: 12px 16px; padding: 12px; border-radius: 14px; background: rgba(239,68,68,.15); border: 1px solid #EF4444; color: #fecaca; font-size: 13px; word-break: break-word; }
</style>
</head>
<body>
<div id="diag"></div>

<header class="top">
  <button class="ham" onclick="openMenu()">&#9776;</button>
  <div class="ttl" id="ttl">Ads Network</div>
  <div class="hi" id="hi"></div>
</header>

<div class="dbg" id="dbg" onclick="closeMenu()"></div>
<aside class="drawer" id="drawer">
  <div class="dcard">
    <div class="dlogo">A</div>
    <div><div class="dtitle" id="d-title">Publisher</div><div class="dsub">DASHBOARD</div></div>
  </div>
  <div id="d-items"></div>
  <div class="dinfo" id="d-info"></div>
  <button class="dswitch" onclick="switchMode()" id="d-switch">Switch to Advertiser</button>
</aside>

<main id="main"></main>

<div class="sbg" id="sbg" onclick="closeSheet()"></div>
<div class="sheet" id="sheet"></div>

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
var tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }
var M = 1000000;
var ME = {};
var MODE = "publisher";
var CURRENT = "dash";
var CH = [];
var BOTS = [];
var ADMIN_TAB = "overview";
var pendingChat = "";
var pendingBot = "";
var BOT_CUR = null;
var cfg = null;
var memDevice = null;
var REGIONS = [
  ["Africa", "NIGERIA, SOUTH AFRICA, EGYPT, KENYA"],
  ["Asia", "INDIA, CHINA, JAPAN"],
  ["Europe", "UNITED KINGDOM, GERMANY, FRANCE, ITALY, SPAIN"],
  ["North America", "UNITED STATES, CANADA, MEXICO"],
  ["South America", "BRAZIL, ARGENTINA, COLOMBIA"],
  ["Oceania", "AUSTRALIA, NEW ZEALAND"]
];
var SLOTS = [];
for (var h = 0; h < 24; h++) {
  SLOTS.push((h < 10 ? "0" : "") + h + ":00");
  SLOTS.push((h < 10 ? "0" : "") + h + ":30");
}

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function money(micro) { return "$" + (Number(micro || 0) / M).toFixed(2); }
function alertMsg(m) { if (tg) { tg.showAlert(m); } else { alert(m); } }
function setTitle(t) { $("ttl").textContent = t; }
function setMain(html) { $("main").innerHTML = html; window.scrollTo(0, 0); }

function getDevice() {
  try {
    var d = localStorage.getItem("adsDevice");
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
  var res = await fetch(path, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", "X-Init-Data": tg ? tg.initData : "", "X-Device": getDevice() },
    body: body ? JSON.stringify(body) : undefined
  });
  var data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) throw new Error(data.error || "Request failed (" + res.status + ")");
  return data;
}

async function loadMe() {
  ME = await api("/api/me");
  $("hi").textContent = ME.first_name ? "Hi, " + ME.first_name : "";
}

function openMenu() {
  renderDrawer();
  $("drawer").classList.add("open");
  $("dbg").classList.add("open");
}
function closeMenu() {
  $("drawer").classList.remove("open");
  $("dbg").classList.remove("open");
}
function openSheet() {
  $("sheet").innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center">' +
    '<div><div style="font-weight:800;font-size:18px">ADD ASSET</div><div class="muted">Choose what you want to monetize</div></div>' +
    '<button class="tile" style="padding:8px 12px;border-radius:12px;color:#fff" onclick="closeSheet()">&#10005;</button></div>' +
    '<div class="optgrid">' +
    '<button class="opt" onclick="go(&quot;add-channel&quot;)"><div class="oi">&#128250;</div><b>Channel</b><small>Earn from ads shown to your channel subscribers.</small></button>' +
    '<button class="opt" onclick="alertMsg(&quot;Mini App monetization is coming soon.&quot;)"><div class="oi">&#128241;</div><b>Mini App</b><small>Coming soon.</small></button>' +
    '<button class="opt" onclick="go(&quot;add-bot&quot;)"><div class="oi">&#129302;</div><b>Bot</b><small>Broadcast sponsored ads to your bot users.</small></button>' +
    '</div>';
  $("sheet").classList.add("open");
  $("sbg").classList.add("open");
}
function closeSheet() {
  $("sheet").classList.remove("open");
  $("sbg").classList.remove("open");
}

function renderDrawer() {
  var items = MODE === "publisher"
    ? [["dash", "Dashboard", "&#127968;"], ["monetize", "Monetize", "&#128250;"], ["withdraw", "Withdraw", "&#8599;"], ["referrals", "Referrals", "&#128101;"], ["ai", "AI Support", "&#129302;"], ["faq", "FAQ", "?"]]
    : [["dash", "Dashboard", "&#127968;"], ["create", "Create campaign", "&#128226;"], ["deposit", "Deposit", "&#128176;"], ["referrals", "Referrals", "&#128101;"], ["ai", "AI Support", "&#129302;"], ["faq", "FAQ", "?"]];
  if (ME.is_admin) items.push(["admin", "Admin panel", "&#128737;"]);
  $("d-title").textContent = MODE === "publisher" ? "Publisher" : "Advertiser";
  $("d-switch").textContent = MODE === "publisher" ? "Switch to Advertiser" : "Switch to Publisher";
  $("d-items").innerHTML = items.map(function (i) {
    return '<button class="ditem' + (CURRENT === i[0] ? " on" : "") + '" onclick="go(&quot;' + i[0] + '&quot;)">' +
      '<span class="dico">' + i[2] + '</span>' + i[1] + '</button>';
  }).join("");
  var info = ME.check
    ? "Your Telegram ID: " + ME.id + "<br>Admin IDs found on server: " + ME.check.admin_count +
      "<br>Admin match: " + (ME.check.matched ? "YES" : "NO")
    : "Loading...";
  $("d-info").innerHTML = info;
}

function switchMode() {
  MODE = MODE === "publisher" ? "advertiser" : "publisher";
  go("dash");
}

async function go(v, arg) {
  closeMenu();
  closeSheet();
  CURRENT = v;
  try {
    if (v === "dash") await viewDash();
    else if (v === "monetize") await viewMonetize();
    else if (v === "config") await viewConfig(arg);
    else if (v === "add-channel") viewAddChannel();
    else if (v === "add-bot") viewAddBot();
    else if (v === "bot") await viewBot(arg);
    else if (v === "withdraw") await viewWithdraw();
    else if (v === "referrals") await viewReferrals();
    else if (v === "ai") viewAI();
    else if (v === "create") viewCreate();
    else if (v === "deposit") viewDeposit();
    else if (v === "faq") viewFaq();
    else if (v === "admin") await viewAdmin();
  } catch (e) { alertMsg(e.message); }
}

function badge(status) {
  var map = {
    approved: ["Active", "p-ok"], verified: ["Active", "p-ok"],
    pending: ["In review", "p-warn"], unverified: ["Not verified", "p-muted"],
    rejected: ["Rejected", "p-bad"], notverified: ["Not verified", "p-muted"]
  };
  var b = map[status] || ["Not verified", "p-muted"];
  return '<span class="pill ' + b[1] + '">' + b[0] + '</span>';
}

async function viewDash() {
  setTitle(MODE === "publisher" ? "Dashboard" : "Advertiser");
  await loadMe();
  renderDrawer();
  var s = await api("/api/stats");
  var html = "";
  if (MODE === "publisher") {
    html += '<div class="hero"><span class="badge-t">Publisher command center</span>' +
      '<h1>Grow, monetize, withdraw.</h1><p>Your bots, channels, earnings and withdrawals in one place.</p>' +
      '<button class="cta" onclick="go(&quot;monetize&quot;)">Monetize more</button></div>';
    html += '<div class="card"><div class="ico gold">&#128176;</div><div class="label">Available balance</div>' +
      '<div class="val">' + money(ME.available_micro) + '</div>' +
      '<div class="muted">' + (ME.pending_micro > 0 ? "Pending " + money(ME.pending_micro) + " (locked " + ME.hold_days + " days)" : "Ready to withdraw") + '</div></div>';
    html += '<div class="grid2">' +
      '<div class="card"><div class="ico">&#128250;</div><div class="label">Monetized bots</div><div class="val">' + s.publisher_bots + '</div></div>' +
      '<div class="card"><div class="ico purple">&#128065;</div><div class="label">Views served</div><div class="val">' + s.publisher_views + '</div></div>' +
      '<div class="card"><div class="ico gold">&#9201;</div><div class="label">Lifetime withdrawn</div><div class="val">' + money(s.lifetime_withdrawn_micro) + '</div></div>' +
      '<div class="card"><div class="ico green">&#9203;</div><div class="label">Pending</div><div class="val">' + money(ME.pending_micro) + '</div></div>' +
      '</div>';
  } else {
    html += '<div class="hero"><span class="badge-t">Advertiser command center</span>' +
      '<h1>Launch campaigns with confidence.</h1><p>Track budget, reach and performance across Telegram.</p>' +
      '<button class="cta" onclick="go(&quot;create&quot;)">Create campaign</button></div>';
    if (ME.available_micro < 15 * M) {
      html += '<div class="warn"><b>Your ad balance is low</b><div class="muted">Deposit funds to keep campaigns running.</div>' +
        '<button class="btn sm" onclick="go(&quot;deposit&quot;)">Deposit</button></div>';
    }
    html += '<div class="card"><div class="ico gold">&#128188;</div><div class="label">Ad balance</div>' +
      '<div class="val">' + money(ME.available_micro) + '</div><div class="muted">Available for campaign spend</div></div>';
    html += '<div class="grid2">' +
      '<div class="card"><div class="ico">&#9889;</div><div class="label">Campaigns</div><div class="val">' + s.campaigns + '</div></div>' +
      '<div class="card"><div class="ico purple">&#128065;</div><div class="label">Views</div><div class="val">' + s.advertiser_views + '</div></div>' +
      '<div class="card"><div class="ico gold">&#128200;</div><div class="label">Total spent</div><div class="val">' + money(s.advertiser_spent_micro) + '</div></div>' +
      '<div class="card"><div class="ico green">&#128737;</div><div class="label">Trust level</div><div class="val" style="font-size:20px">New</div></div>' +
      '</div>';
    var list = await api("/api/campaigns/mine");
    html += '<div class="sec">My campaigns</div>';
    html += list.length ? list.map(campCardAdv).join("") : '<p class="muted" style="padding:0 16px">No campaigns yet.</p>';
  }
  setMain(html);
}

function campCardAdv(c) {
  return '<div class="card"><h3>#' + c.id + ' ' + esc(c.title) + '</h3><div class="muted">' +
    esc(c.ad_type) + ' · ' + esc(c.target) + ' · ' + esc(c.countries) +
    '<br>Spent ' + money(c.spent_micro) + ' of ' + money(c.budget_micro) +
    '<br>Status: <b>' + esc(c.status) + '</b></div></div>';
}

async function viewMonetize() {
  setTitle("Monetize");
  BOTS = await api("/api/publishers");
  CH = await api("/api/channels/mine");
  var active = CH.filter(function (c) { return c.status === "approved"; }).length +
    BOTS.filter(function (b) { return b.verified; }).length;
  var review = CH.filter(function (c) { return c.status === "pending"; }).length;
  setMain(
    '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:center">' +
    '<div style="font-weight:800;font-size:22px">MONETIZE</div>' +
    '<button class="plus" onclick="openSheet()">+</button></div>' +
    '<div class="row" style="margin:14px 0 0">' +
    '<div class="tile"><span class="muted">Assets</span><b>' + (CH.length + BOTS.length) + '</b></div>' +
    '<div class="tile"><span class="muted">Active</span><b>' + active + '</b></div>' +
    '<div class="tile"><span class="muted">Review</span><b>' + review + '</b></div></div></div>' +
    '<div class="search"><input id="q" placeholder="Search assets" oninput="renderAssets()">' +
    '<select id="flt" onchange="renderAssets()"><option value="all">All</option><option value="ch">Channels</option><option value="bot">Bots</option></select></div>' +
    '<div id="assets"></div>'
  );
  renderAssets();
}

function renderAssets() {
  var q = ($("q") ? $("q").value : "").trim().toLowerCase();
  var f = $("flt") ? $("flt").value : "all";
  var chs = CH.filter(function (c) {
    return (f === "all" || f === "ch") && (!q || (c.chat + " " + (c.display_name || c.title || "")).toLowerCase().indexOf(q) !== -1);
  });
  var bots = BOTS.filter(function (b) {
    return (f === "all" || f === "bot") && (!q || b.bot_username.toLowerCase().indexOf(q) !== -1);
  });
  var html = "";
  if (chs.length) {
    html += '<div class="sec">Channels · ' + chs.length + '</div>';
    html += chs.map(function (c) {
      return '<div class="acard" onclick="go(&quot;config&quot;,' + c.id + ')">' +
        '<div class="aico">&#128250;</div><div class="ainfo">' +
        '<div class="atitle">' + esc(c.display_name || c.title || c.chat) + '</div>' +
        '<div class="asub">' + esc(c.chat) + '</div>' +
        '<div class="ameta">' + c.members + ' subscribers · ' + c.posts_per_day + '/day · ' + esc(c.regions) + '</div></div>' +
        badge(c.status) + '</div>';
    }).join("");
  }
  if (bots.length) {
    html += '<div class="sec">Bots · ' + bots.length + '</div>';
    html += bots.map(function (b) {
      return '<div class="acard" onclick="go(&quot;bot&quot;,' + b.id + ')">' +
        '<div class="aico">&#129302;</div><div class="ainfo">' +
        '<div class="atitle">' + esc(b.bot_username) + '</div>' +
        '<div class="asub">' + b.views + ' views served</div></div>' +
        badge(b.verified ? "verified" : "notverified") + '</div>';
    }).join("");
  }
  if (!chs.length && !bots.length) {
    html = '<p class="muted" style="padding:0 16px">No assets yet. Tap + to add a channel or bot.</p>';
  }
  $("assets").innerHTML = html;
}

function viewAddChannel() {
  setTitle("Add channel");
  pendingChat = "";
  setMain(
    '<div class="card" style="margin-top:14px"><h3>Register a channel</h3>' +
    '<p class="muted">Make the channel public and add this bot as an administrator. Channels need at least 200 members. Member count does not prove every subscriber is genuine.</p>' +
    '<label>Channel username</label><input id="in-chat" placeholder="@yourchannel">' +
    '<button class="btn" onclick="chCode()">Get verification code</button>' +
    '<div id="step" style="margin-top:10px"></div></div>'
  );
}

async function chCode() {
  var r = await api("/api/channel/add", { chat: $("in-chat").value });
  pendingChat = r.chat;
  $("step").innerHTML = '<div class="muted">Add this code to your channel description:</div>' +
    '<p><code>' + esc(r.code) + '</code></p><div class="muted">Then tap verify.</div>' +
    '<button class="btn cyan" onclick="chVerify()">Verify and submit</button>';
}

async function chVerify() {
  var r = await api("/api/channel/verify", { chat: pendingChat });
  alertMsg(r.status === "approved" ? "Channel approved." : "Submitted. An admin will review it.");
  go("monetize");
}

function viewAddBot() {
  setTitle("Add bot");
  pendingBot = "";
  setMain(
    '<div class="card" style="margin-top:14px"><h3>Register a bot</h3>' +
    '<p class="muted">Publishers earn for every verified view. You will put a verification code in your bot&#39;s About text.</p>' +
    '<label>Your bot username</label><input id="in-bot" placeholder="@yourbot">' +
    '<button class="btn" onclick="botCode()">Get verification code</button>' +
    '<div id="step" style="margin-top:10px"></div></div>'
  );
}

async function botCode() {
  var r = await api("/api/publisher/add", { bot: $("in-bot").value });
  pendingBot = r.bot;
  $("step").innerHTML = '<div class="muted">Put this code in your bot About text:</div>' +
    '<p><code>' + esc(r.code) + '</code></p>' +
    '<button class="btn cyan" onclick="botCheck()">Verify</button>';
}

async function botCheck() {
  var r = await api("/api/publisher/verify", { bot: pendingBot });
  if (r.key) {
    $("step").innerHTML = '<div class="ok">Verified.</div><div class="muted" style="margin-top:8px">Your SDK key is shown once. Save it now.</div>' +
      '<p><code>' + esc(r.key) + '</code></p><button class="btn" onclick="go(&quot;monetize&quot;)">Done</button>';
  } else {
    alertMsg("This bot is already verified.");
    go("monetize");
  }
}

async function viewBot(id) {
  if (!BOTS.length) BOTS = await api("/api/publishers");
  var b = BOTS.find(function (x) { return x.id === id; });
  if (!b) { alertMsg("Bot not found."); return; }
  BOT_CUR = b.bot_username;
  setTitle("Bot");
  var body = b.verified
    ? '<div class="muted">Your SDK key is shown once when issued. Keep it on your bot server only, never in public code.</div>' +
      '<button class="btn" onclick="botRotate()">New SDK key</button>'
    : '<div class="muted">Put this code in your bot About text, then verify.</div>' +
      '<p><code>' + esc(b.verify_code) + '</code></p><button class="btn cyan" onclick="botVerifyNow()">Verify</button>';
  setMain(
    '<div class="card" style="margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:center">' +
    '<h3 style="margin:0">' + esc(b.bot_username) + '</h3>' + badge(b.verified ? "verified" : "notverified") + '</div>' +
    '<div class="muted" style="margin-top:8px">' + b.views + ' views served</div></div>' +
    '<div class="card"><h3>Integration</h3>' + body + '<div id="bot-out"></div></div>'
  );
}

async function botVerifyNow() {
  var r = await api("/api/publisher/verify", { bot: BOT_CUR });
  BOTS = [];
  if (r.key) {
    $("bot-out").innerHTML = '<div class="ok" style="margin-top:10px">Verified.</div><p><code>' + esc(r.key) + '</code></p>';
  } else {
    alertMsg("Verified.");
  }
}

async function botRotate() {
  var r = await api("/api/publisher/rotate", { bot: BOT_CUR });
  $("bot-out").innerHTML = '<div class="muted" style="margin-top:10px">New key. The old key stops working now.</div><p><code>' + esc(r.key) + '</code></p>';
}

async function viewConfig(id) {
  if (!CH.length) CH = await api("/api/channels/mine");
  var c = CH.find(function (x) { return x.id === id; });
  if (!c) { alertMsg("Channel not found."); return; }
  var times = c.post_times ? c.post_times.split(",").filter(Boolean) : [];
  cfg = {
    id: c.id,
    chat: c.chat,
    chatId: c.tg_chat_id,
    name: c.display_name || c.title || "",
    posts: c.posts_per_day || 1,
    times: times.slice(0, c.posts_per_day || 1),
    teaser: c.teaser !== 0,
    regions: c.regions ? c.regions.split(",").filter(Boolean) : ["Africa"]
  };
  setTitle("Configure");
  setMain(
    '<div class="card" style="margin-top:14px"><div style="font-weight:800;font-size:22px">Configure</div>' +
    '<div class="muted">Reviewing ' + esc(cfg.chat) + '</div></div>' +
    '<div class="grid2" style="margin-top:0">' +
    '<div><label>Display name</label><input id="cf-name" maxlength="60" value="' + esc(cfg.name) + '"></div>' +
    '<div><label>Chat ID</label><div class="box-read">' + esc(cfg.chatId || "Not set") + '</div></div></div>' +
    '<div class="sec">Post frequency (per day)</div>' +
    '<div class="card"><div class="seg" id="seg"></div>' +
    '<div class="muted" style="margin-top:8px;text-align:center"><span style="color:#00C8FF">Tip:</span> 1-2 posts for maximum engagement</div></div>' +
    '<div class="sec">Posting times</div>' +
    '<div class="card"><div class="slots" id="slots"></div>' +
    '<div class="muted" style="margin-top:10px" id="hint"></div></div>' +
    '<div class="card"><div class="toggle"><div><h3 style="margin:0">Teaser ads</h3>' +
    '<div class="muted">Allow short sponsored messages on eligible channel posts.</div></div>' +
    '<button class="switch" id="teaser" onclick="toggleTeaser()"></button></div></div>' +
    '<div class="sec">Target audience</div>' +
    '<div class="card" id="regions"></div>' +
    '<div class="grid2" style="margin-top:6px"><button class="btn ghost" onclick="go(&quot;monetize&quot;)">Back</button>' +
    '<button class="btn" onclick="saveConfig()">Complete</button></div>'
  );
  drawConfig();
}

function drawConfig() {
  $("seg").innerHTML = [1, 2, 3].map(function (n) {
    return '<button class="' + (cfg.posts === n ? "on" : "") + '" onclick="setPosts(' + n + ')">' + n + (n === 1 ? " post" : " posts") + '</button>';
  }).join("");
  $("slots").innerHTML = SLOTS.map(function (t) {
    return '<button class="slot ' + (cfg.times.indexOf(t) !== -1 ? "on" : "") + '" onclick="toggleTime(&quot;' + t + '&quot;)">' + t + '</button>';
  }).join("");
  $("hint").textContent = "Select " + cfg.posts + " time(s) in 30-minute intervals. Selected: " + cfg.times.length + " of " + cfg.posts + ".";
  $("teaser").classList.toggle("on", cfg.teaser);
  $("regions").innerHTML = REGIONS.map(function (r) {
    var on = cfg.regions.indexOf(r[0]) !== -1;
    return '<button class="region ' + (on ? "on" : "") + '" onclick="toggleRegion(&quot;' + r[0] + '&quot;)">' +
      '<span>' + r[0] + '<small>' + r[1] + '</small></span>' + (on ? '<span class="tick">&#10003;</span>' : '') + '</button>';
  }).join("");
}

function setPosts(n) {
  cfg.posts = n;
  if (cfg.times.length > n) cfg.times = cfg.times.slice(0, n);
  drawConfig();
}

function toggleTime(t) {
  var i = cfg.times.indexOf(t);
  if (i !== -1) {
    cfg.times.splice(i, 1);
  } else {
    if (cfg.times.length >= cfg.posts) {
      alertMsg("You can select up to " + cfg.posts + " time(s). Choose more posts per day to add times.");
      return;
    }
    cfg.times.push(t);
    cfg.times.sort();
  }
  drawConfig();
}

function toggleTeaser() {
  cfg.teaser = !cfg.teaser;
  drawConfig();
}

function toggleRegion(name) {
  var i = cfg.regions.indexOf(name);
  if (i !== -1) {
    if (cfg.regions.length === 1) { alertMsg("Choose at least one target audience."); return; }
    cfg.regions.splice(i, 1);
  } else {
    cfg.regions.push(name);
  }
  drawConfig();
}

async function saveConfig() {
  if (cfg.times.length !== cfg.posts) {
    alertMsg("Choose " + cfg.posts + " posting time(s) to continue.");
    return;
  }
  await api("/api/channel/config", {
    id: cfg.id,
    display_name: $("cf-name").value,
    posts_per_day: cfg.posts,
    post_times: cfg.times,
    teaser: cfg.teaser,
    regions: cfg.regions
  });
  CH = [];
  alertMsg("Saved.");
  go("monetize");
}

async function viewWithdraw() {
  setTitle("Withdraw");
  await loadMe();
  var list = await api("/api/withdrawals");
  setMain(
    '<div class="card" style="margin-top:14px"><div class="ico gold">&#128176;</div><div class="label">Available balance</div>' +
    '<div class="val">' + money(ME.available_micro) + '</div>' +
    '<div class="muted">' + (ME.pending_micro > 0 ? "Pending " + money(ME.pending_micro) + ". Becomes available " + ME.hold_days + " days after each view." : "No pending earnings.") + '</div></div>' +
    '<div class="card"><h3>Request withdrawal</h3>' +
    '<label>Amount (USDT, minimum 10)</label><input id="w-amount" type="number" step="0.01">' +
    '<label>Method</label><select id="w-method"><option value="usdt_bep20">USDT (BEP20), no fee</option><option value="btc">Bitcoin, 2 USDT fee</option></select>' +
    '<label>Wallet address</label><input id="w-address">' +
    '<button class="btn" onclick="withdraw()">Request withdrawal</button>' +
    '<p class="muted">Withdrawals are reviewed by an admin before payment.</p></div>' +
    '<div class="sec">History</div>' +
    (list.length ? list.map(function (w) {
      return '<div class="card"><div class="muted">' + esc(w.method) + ' · ' + money(w.amount_micro) + ' · fee ' + money(w.fee_micro) +
        '<br>Status: <b>' + esc(w.status) + '</b>' + (w.tx ? '<br>tx ' + esc(w.tx) : '') + '</div></div>';
    }).join("") : '<p class="muted" style="padding:0 16px">No withdrawals yet.</p>')
  );
}

async function withdraw() {
  try {
    await api("/api/withdraw", { amount: $("w-amount").value, method: $("w-method").value, address: $("w-address").value });
    alertMsg("Withdrawal requested. An admin will review it.");
    go("withdraw");
  } catch (e) { alertMsg(e.message); }
}

async function viewReferrals() {
  setTitle("Referrals");
  var r = await api("/api/referrals");
  var linkHtml = r.link
    ? '<div class="addr" id="ref-link">' + esc(r.link) + '</div><button class="btn" onclick="copyLink()">Copy link</button>'
    : '<p class="muted">Your referral code is <code>ref_' + ME.id + '</code>. The admin has not set the Mini App link yet.</p>';
  var list = r.list.length
    ? r.list.map(function (x) {
        var name = x.first_name || ("User " + x.referred_id);
        var uname = x.username ? ' <span class="muted">@' + esc(x.username) + '</span>' : "";
        var st = x.credited_at
          ? '<span class="ok">Credited ' + money(x.reward_micro) + '</span>'
          : '<span class="muted">Waiting for first approved campaign or bot verification</span>';
        return '<div class="card"><h3>' + esc(name) + uname + '</h3><div class="muted">' + st + '</div></div>';
      }).join("")
    : '<p class="muted" style="padding:0 16px">No referrals yet.</p>';
  setMain(
    '<div class="card" style="margin-top:14px"><h3>Invite friends</h3>' +
    '<p class="muted">You earn 1 USDT for each person who joins with your link. It is credited once their first campaign is approved or they verify a bot.</p>' +
    linkHtml + '</div>' +
    '<div class="grid2">' +
    '<div class="card"><div class="ico">&#128101;</div><div class="label">Referred</div><div class="val">' + r.total + '</div></div>' +
    '<div class="card"><div class="ico green">&#9989;</div><div class="label">Credited</div><div class="val">' + r.credited + '</div></div>' +
    '<div class="card"><div class="ico gold">&#128176;</div><div class="label">Earned</div><div class="val">' + money(r.earned_micro) + '</div></div>' +
    '<div class="card"><div class="ico purple">&#9203;</div><div class="label">Waiting</div><div class="val">' + r.pending + '</div></div>' +
    '</div>' +
    '<div class="sec">Your referrals</div>' + list
  );
}

function copyLink() {
  var t = $("ref-link").textContent;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(t).then(function () { alertMsg("Link copied."); }, function () { alertMsg(t); });
  } else {
    alertMsg(t);
  }
}

function viewAI() {
  setTitle("AI Support");
  setMain(
    '<div class="card" style="margin-top:14px"><h3>Ask about Ads Network</h3>' +
    '<p class="muted">Ask how to add a bot or channel, rates, deposits, withdrawals, campaigns, referrals or the admin panel.</p>' +
    '<div class="chat" id="chat"></div>' +
    '<label>Your question</label><textarea id="ai-q" rows="2" maxlength="500"></textarea>' +
    '<button class="btn" onclick="askAI()">Send</button></div>'
  );
  addMsg("bot", "Hi, I am the Ads Network assistant. What would you like to know?");
}

function addMsg(who, text) {
  var d = document.createElement("div");
  d.className = "bubble " + (who === "me" ? "me" : "bot");
  d.textContent = text;
  $("chat").appendChild(d);
  $("chat").scrollTop = $("chat").scrollHeight;
}

async function askAI() {
  var q = $("ai-q").value.trim();
  if (!q) return;
  $("ai-q").value = "";
  addMsg("me", q);
  try {
    var r = await api("/api/ai", { question: q });
    addMsg("bot", r.answer);
  } catch (e) {
    addMsg("bot", e.message);
  }
}

function viewCreate() {
  setTitle("Create campaign");
  setMain(
    '<div class="card" style="margin-top:14px"><h3>New campaign</h3>' +
    '<label>Type</label><select id="c-type" onchange="showRate()"><option value="view">Views</option><option value="channel_join">Channel subscribers</option><option value="bot_start">Bot start</option></select>' +
    '<div class="muted" id="c-rate"></div>' +
    '<label>Target (@username)</label><input id="c-target" placeholder="@yourbot or @yourchannel">' +
    '<label>Title</label><input id="c-title" maxlength="100">' +
    '<label>Text</label><textarea id="c-body" rows="3" maxlength="300"></textarea>' +
    '<label>Image URL (https, optional)</label><input id="c-image">' +
    '<label>Countries (ALL, or codes like US,NG,GB)</label><input id="c-countries" value="ALL">' +
    '<label>Total budget (USDT, minimum 15)</label><input id="c-budget" type="number" step="0.01">' +
    '<label>Daily budget (USDT, optional)</label><input id="c-daily" type="number" step="0.01">' +
    '<button class="btn" onclick="createCampaign()">Submit for approval</button>' +
    '<p class="muted">The budget is reserved from your ad balance. An admin approves the campaign before it goes live.</p></div>'
  );
  showRate();
}

function showRate() {
  var t = $("c-type").value;
  var text = { view: "15 USDT per 1000 views.", channel_join: "15 USDT per 1000 subscribers.", bot_start: "20 USDT per 1000 bot starts." };
  $("c-rate").textContent = text[t] || "";
}

async function createCampaign() {
  try {
    await api("/api/campaigns", {
      ad_type: $("c-type").value, target: $("c-target").value, title: $("c-title").value,
      body: $("c-body").value, image: $("c-image").value, countries: $("c-countries").value,
      budget: $("c-budget").value, daily: $("c-daily").value
    });
    alertMsg("Campaign sent for admin approval. The budget was reserved from your balance.");
    go("dash");
  } catch (e) { alertMsg(e.message); }
}

async function viewDeposit() {
  setTitle("Deposit");
  await loadMe();
  setMain(
    '<div class="card" style="margin-top:14px"><div class="ico gold">&#128176;</div><div class="label">Ad balance</div>' +
    '<div class="val">' + money(ME.available_micro) + '</div></div>' +
    '<div class="card"><h3>Add funds</h3>' +
    '<p class="muted">Minimum deposit 50 USDT. Send the payment to one of the addresses below, then contact @vinicius001jr with your Telegram ID and the transaction hash.</p>' +
    '<div class="label">USDT (BEP20)</div><div class="addr">' + esc(ME.deposit_bep20 || "Not set yet") + '</div>' +
    '<div class="label">Bitcoin</div><div class="addr">' + esc(ME.deposit_btc || "Not set yet") + '</div></div>'
  );
}

function viewFaq() {
  setTitle("FAQ");
  setMain(
    '<div class="card" style="margin-top:14px"><h3>How do I earn?</h3><p class="muted">Add your bot and verify it with the code in its About text. Your SDK key lets your bot show ads and pays 0.75 USDT per 1000 views. Channels with at least 200 members can be registered for review.</p></div>' +
    '<div class="card"><h3>When can I withdraw?</h3><p class="muted">Earnings are locked for 7 days, then move to your available balance. Minimum withdrawal is 10 USDT.</p></div>' +
    '<div class="card"><h3>How do referrals pay?</h3><p class="muted">You earn 1 USDT when someone joins with your link and their first campaign is approved or they verify a bot.</p></div>' +
    '<div class="card"><h3>How do campaigns work?</h3><p class="muted">Advertisers pick a type and a budget. An admin approves the campaign before it is shown.</p></div>' +
    '<div class="card"><h3>Need help?</h3><p class="muted">Use AI Support in the menu, or contact @vinicius001jr on Telegram.</p></div>'
  );
}

async function viewAdmin() {
  if (!ME.is_admin) { alertMsg("Admins only."); return; }
  setTitle("Admin panel");
  setMain(
    '<div class="tabs" style="margin-top:14px">' +
    tabBtn("overview", "Overview") + tabBtn("channels", "Channels") + tabBtn("campaigns", "Campaigns") +
    tabBtn("payouts", "Payouts") + tabBtn("deposits", "Deposits") + tabBtn("rates", "Rates") +
    '</div><div id="adm"></div>'
  );
  await adminTab(ADMIN_TAB);
}

function tabBtn(key, label) {
  return '<button class="' + (ADMIN_TAB === key ? "on" : "") + '" onclick="adminTab(&quot;' + key + '&quot;)">' + label + '</button>';
}

async function adminTab(name) {
  ADMIN_TAB = name;
  var tabs = document.querySelectorAll(".tabs button");
  var keys = ["overview", "channels", "campaigns", "payouts", "deposits", "rates"];
  tabs.forEach(function (b, i) { b.classList.toggle("on", keys[i] === name); });
  try {
    if (name === "overview") await admOverview();
    if (name === "channels") await admChannels();
    if (name === "campaigns") await admCampaigns();
    if (name === "payouts") await admPayouts();
    if (name === "deposits") admDeposits();
    if (name === "rates") await admRates();
  } catch (e) { alertMsg(e.message); }
}

async function admOverview() {
  var d = await api("/api/admin/overview");
  var pc = d.channels.filter(function (c) { return c.status === "pending"; }).length;
  var ac = d.channels.filter(function (c) { return c.status === "approved"; }).length;
  var pk = d.campaigns.filter(function (c) { return c.status === "pending"; }).length;
  var ak = d.campaigns.filter(function (c) { return c.status === "active"; }).length;
  var pw = d.withdrawals.filter(function (w) { return w.status === "pending"; }).length;
  $("adm").innerHTML =
    '<div class="grid2" style="margin-top:0">' +
    '<div class="card"><div class="label">Channels to review</div><div class="val">' + pc + '</div></div>' +
    '<div class="card"><div class="label">Approved channels</div><div class="val">' + ac + '</div></div>' +
    '<div class="card"><div class="label">Campaigns to review</div><div class="val">' + pk + '</div></div>' +
    '<div class="card"><div class="label">Active campaigns</div><div class="val">' + ak + '</div></div>' +
    '<div class="card"><div class="label">Withdrawals pending</div><div class="val">' + pw + '</div></div>' +
    '<div class="card"><div class="label">Min channel members</div><div class="val">' + d.config.min_members + '</div></div>' +
    '</div>';
}

async function admChannels() {
  var d = await api("/api/admin/overview");
  $("adm").innerHTML = d.channels.length ? d.channels.map(function (c) {
    var actions = c.status === "pending"
      ? '<input id="rj' + c.id + '" placeholder="Rejection reason (needed to reject)" style="margin-top:8px">' +
        '<button class="btn sm" onclick="admCh(' + c.id + ',&quot;approve&quot;)">Approve</button> ' +
        '<button class="btn sm ghost" onclick="admCh(' + c.id + ',&quot;reject&quot;)">Reject</button>'
      : "";
    return '<div class="card"><h3>' + esc(c.chat) + '</h3><div class="muted">' + esc(c.title) + ' · ' + c.members +
      ' members · Owner ' + c.owner + '<br>Status: <b>' + esc(c.status) + '</b>' +
      (c.reject_reason ? '<br>Reason: ' + esc(c.reject_reason) : '') + '</div>' + actions + '</div>';
  }).join("") : '<p class="muted">No channel applications.</p>';
}

async function admCh(id, action) {
  try {
    var f = $("rj" + id);
    await api("/api/admin/channel", { id: id, action: action, reason: f ? f.value : "" });
    await admChannels();
  } catch (e) { alertMsg(e.message); }
}

async function admCampaigns() {
  var d = await api("/api/admin/overview");
  $("adm").innerHTML = d.campaigns.length ? d.campaigns.map(function (c) {
    var btns = "";
    if (c.status === "pending") {
      btns = '<button class="btn sm" onclick="admCamp(' + c.id + ',&quot;approve&quot;)">Approve</button> ' +
        '<button class="btn sm ghost" onclick="admCamp(' + c.id + ',&quot;reject&quot;)">Reject and refund</button>';
    } else if (c.status === "active") {
      btns = '<button class="btn sm ghost" onclick="admCamp(' + c.id + ',&quot;pause&quot;)">Pause</button> ' +
        '<button class="btn sm ghost" onclick="admCamp(' + c.id + ',&quot;close&quot;)">Close and refund</button>';
    } else if (c.status === "paused") {
      btns = '<button class="btn sm" onclick="admCamp(' + c.id + ',&quot;resume&quot;)">Resume</button> ' +
        '<button class="btn sm ghost" onclick="admCamp(' + c.id + ',&quot;close&quot;)">Close and refund</button>';
    }
    return '<div class="card"><h3>#' + c.id + ' ' + esc(c.title) + '</h3><div class="muted">' +
      esc(c.ad_type) + ' · ' + esc(c.target) + ' · ' + esc(c.countries) +
      '<br>Budget ' + money(c.budget_micro) + ' · Spent ' + money(c.spent_micro) +
      '<br>Advertiser ' + c.advertiser + ' · Status: <b>' + esc(c.status) + '</b></div>' + btns + '</div>';
  }).join("") : '<p class="muted">No campaigns.</p>';
}

async function admCamp(id, action) {
  try {
    await api("/api/admin/campaign", { id: id, action: action });
    await admCampaigns();
  } catch (e) { alertMsg(e.message); }
}

async function admPayouts() {
  var d = await api("/api/admin/overview");
  $("adm").innerHTML = d.withdrawals.length ? d.withdrawals.map(function (w) {
    var actions = w.status === "pending"
      ? '<input id="tx' + w.id + '" placeholder="Transaction hash" style="margin-top:8px">' +
        '<button class="btn sm" onclick="admWd(' + w.id + ',&quot;paid&quot;)">Mark paid</button> ' +
        '<button class="btn sm ghost" onclick="admWd(' + w.id + ',&quot;reject&quot;)">Reject and refund</button>'
      : "";
    return '<div class="card"><h3>#' + w.id + ' ' + esc(w.method) + '</h3><div class="muted">User ' + w.user_id +
      ' · Requested ' + money(w.amount_micro) + ' · Fee ' + money(w.fee_micro) +
      ' · Net ' + money(w.amount_micro - w.fee_micro) + '<br>' + esc(w.address) +
      '<br>Status: <b>' + esc(w.status) + '</b>' + (w.tx ? ' · tx ' + esc(w.tx) : '') + '</div>' + actions + '</div>';
  }).join("") : '<p class="muted">No withdrawals.</p>';
}

async function admWd(id, action) {
  try {
    var f = $("tx" + id);
    await api("/api/admin/withdrawal", { id: id, action: action, tx: action === "paid" && f ? f.value : "" });
    await admPayouts();
  } catch (e) { alertMsg(e.message); }
}

function admDeposits() {
  $("adm").innerHTML =
    '<div class="card"><h3>Credit a deposit</h3>' +
    '<label>User ID</label><input id="a-uid" type="number">' +
    '<label>Amount (USDT, minimum 50)</label><input id="a-amt" type="number" step="0.01">' +
    '<label>Transaction hash</label><input id="a-tx">' +
    '<button class="btn" onclick="admDeposit()">Credit</button></div>';
}

async function admDeposit() {
  try {
    await api("/api/admin/deposit", { user_id: $("a-uid").value, amount: $("a-amt").value, tx: $("a-tx").value });
    alertMsg("Deposit credited.");
  } catch (e) { alertMsg(e.message); }
}

async function admRates() {
  var d = await api("/api/admin/overview");
  var c = d.config;
  $("adm").innerHTML =
    '<div class="card"><h3>Reward rates (USDT)</h3>' +
    '<label>Publisher receives per 1000 views (max 15)</label><input id="r-pub" type="number" step="0.01" value="' + c.pub + '">' +
    '<label>Publisher receives per valid click</label><input id="r-click" type="number" step="0.01" value="' + c.click_pay + '">' +
    '<label>Advertiser pays per valid click</label><input id="r-cost" type="number" step="0.01" value="' + c.click_cost + '">' +
    '<label>Click rewards</label><select id="r-on"><option value="0"' + (c.click_enabled ? "" : " selected") + '>Off</option><option value="1"' + (c.click_enabled ? " selected" : "") + '>On</option></select>' +
    '<label>Minimum channel members</label><input id="r-min" type="number" step="1" value="' + c.min_members + '">' +
    '<button class="btn" onclick="admSaveRates()">Save rates</button>' +
    '<p class="muted">Rates apply to new events only. Past earnings are not changed.</p></div>';
}

async function admSaveRates() {
  try {
    await api("/api/admin/config", {
      pub_cpm: $("r-pub").value, click_pay: $("r-click").value, click_cost: $("r-cost").value,
      min_members: $("r-min").value, click_enabled: $("r-on").value === "1"
    });
    alertMsg("Rates saved.");
  } catch (e) { alertMsg(e.message); }
}

(async function start() {
  try {
    await loadMe();
    renderDrawer();
    await go("dash");
  } catch (e) { alertMsg(e.message); }
})();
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
const REF_REWARD = 1 * M;
const REF_WINDOW = 600;
const REGION_GROUPS = ["Africa", "Asia", "Europe", "North America", "South America", "Oceania"];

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

const KB = [
  { k: ["add bot", "register bot", "my bot", "verify bot", "bot verification", "verification code", "about text"],
    a: "To add a bot: open Monetize, tap +, choose Bot, enter your bot username, then get the verification code. Put that code in your bot's About text, wait a minute, and tap Verify. Once verified, your SDK key is shown once. Save it on your bot server only." },
  { k: ["sdk", "api key", "integrate", "integration", "code", "sdk key"],
    a: "Integrate the SDK on your bot's server using the SDK key from the bot's page. Never put the key in public or frontend code. If the key leaks, tap New SDK key on the bot page, which replaces the old key." },
  { k: ["rate", "rates", "earn", "pay", "per 1000", "cpm", "how much", "views", "price"],
    a: "Publishers earn 0.75 USDT per 1000 views. Advertisers pay 15 USDT per 1000 views, 15 USDT per 1000 channel subscribers, and 20 USDT per 1000 bot starts. The minimum campaign budget is 15 USDT." },
  { k: ["withdraw", "withdrawal", "payout", "cash out", "get paid", "hold", "locked", "pending", "minimum withdraw"],
    a: "Earnings are locked for 7 days, then move to your available balance. The minimum withdrawal is 10 USDT. USDT (BEP20) has no fee. Bitcoin has a 2 USDT fee. An admin reviews every withdrawal before payment." },
  { k: ["deposit", "fund", "top up", "topup", "add money", "add balance", "ad balance"],
    a: "The minimum deposit is 50 USDT. Send the payment to the address on the Deposit page, then contact @vinicius001jr with your Telegram ID and the transaction hash. An admin credits your balance after checking it." },
  { k: ["channel", "subscriber", "subscribers", "200 members", "members"],
    a: "To register a channel: make it public, add the bot as an administrator, and have at least 200 members. Tap Monetize, then +, then Channel. Add the verification code to the channel description, then tap Verify and submit. An admin must approve it before it can be used for ads." },
  { k: ["campaign", "advert", "advertise", "ad campaign", "create ad", "approval", "approve", "budget"],
    a: "To run an ad, open Create campaign, choose a type (views, channel subscribers or bot start), enter the target @username, title, text and budget (minimum 15 USDT). The budget is reserved from your ad balance. An admin approves the campaign before it goes live. Rejected or closed campaigns are refunded." },
  { k: ["referral", "refer", "invite", "referrals", "friend"],
    a: "Open Referrals to get your link. You earn 1 USDT for each person who joins with your link. It is credited once their first campaign is approved or they verify a bot. Referral credits are not paid before that." },
  { k: ["admin", "admin panel", "administrator"],
    a: "The Admin panel appears in the menu only for Telegram IDs listed in ADMIN_IDS on the server. Admins review channels, campaigns, withdrawals and deposits, and set reward rates." },
  { k: ["mini app", "miniapp"],
    a: "Mini App monetization is coming soon. For now you can monetize channels and bots." },
  { k: ["help", "support", "contact", "problem", "error", "not working"],
    a: "For help, contact @vinicius001jr on Telegram and include your Telegram ID and a short description of the problem." },
  { k: ["hello", "hi", "hey", "start"],
    a: "Hello. Ask me how to add a bot or channel, rates, deposits, withdrawals, campaigns, referrals, or the admin panel." }
];

function kbAnswer(question) {
  var q = question.toLowerCase();
  var best = null, bestScore = 0;
  for (var i = 0; i < KB.length; i++) {
    var score = 0;
    for (var j = 0; j < KB[i].k.length; j++) {
      if (q.indexOf(KB[i].k[j]) !== -1) score += KB[i].k[j].length;
    }
    if (score > bestScore) { bestScore = score; best = KB[i]; }
  }
  if (best) return best.a;
  return "I can answer questions about adding bots and channels, rates, deposits, withdrawals, campaigns, referrals and the admin panel. For anything else, contact @vinicius001jr on Telegram.";
}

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

async function creditReferral(db, uid, reason) {
  const r = await db.prepare("SELECT * FROM referrals WHERE referred_id=? AND credited_at IS NULL").bind(uid).first();
  if (!r) return;
  try {
    await db.batch([
      db.prepare(
        "INSERT INTO ledger (user_id, amount_micro, kind, ref_key, available_at, created_at) VALUES (?,?,'referral',?,0,?)"
      ).bind(r.referrer_id, REF_REWARD, "ref:" + uid, now()),
      db.prepare(
        "UPDATE referrals SET credited_at=?, reward_micro=?, reason=? WHERE referred_id=? AND credited_at IS NULL"
      ).bind(now(), REF_REWARD, reason, uid),
    ]);
  } catch (e) {
    // Already credited (unique ref_key). Nothing to do.
  }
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
  const initData = request.headers.get("X-Init-Data") || "";
  const user = await verifyInitData(initData, env.BOT_TOKEN);
  if (!user) throw new Problem("Open this app from Telegram.", 401);

  const db = env.DB;
  const p = url.pathname, m = request.method;
  const device = (request.headers.get("X-Device") || "").slice(0, 64);
  const isAdmin = admins(env).has(user.id);

  const existed = await db.prepare("SELECT created_at FROM users WHERE tg_id=?").bind(user.id).first();
  await db.prepare(
    "INSERT INTO users (tg_id, first_name, username, created_at) VALUES (?,?,?,?) " +
    "ON CONFLICT(tg_id) DO UPDATE SET first_name=excluded.first_name, username=excluded.username"
  ).bind(user.id, user.first_name || "", user.username || null, now()).run();

  const startParam = new URLSearchParams(initData).get("start_param") || "";
  if (!existed && /^ref_\d+$/.test(startParam)) {
    const rid = Number(startParam.slice(4));
    if (rid !== user.id) {
      const referrer = await db.prepare("SELECT tg_id FROM users WHERE tg_id=?").bind(rid).first();
      if (referrer) {
        await db.prepare(
          "INSERT OR IGNORE INTO referrals (referred_id, referrer_id, created_at) VALUES (?,?,?)"
        ).bind(user.id, rid, now()).run();
      }
    }
  }

  if (m === "GET" && p === "/api/me") return meRoute(db, user, env, isAdmin);
  if (m === "GET" && p === "/api/stats") return statsRoute(db, user);
  if (m === "GET" && p === "/api/referrals") return referralsRoute(db, user, env);
  if (m === "POST" && p === "/api/ai") return aiRoute(await body(request));
  if (m === "GET" && p === "/api/publishers") return publisherList(db, user);
  if (m === "POST" && p === "/api/publisher/add") return publisherAdd(await body(request), db, user);
  if (m === "POST" && p === "/api/publisher/verify") return publisherVerify(await body(request), db, user);
  if (m === "POST" && p === "/api/publisher/rotate") return publisherRotate(await body(request), db, user);
  if (m === "GET" && p === "/api/channels/mine") return channelList(db, user);
  if (m === "POST" && p === "/api/channel/add") return channelAdd(await body(request), env, db, user);
  if (m === "POST" && p === "/api/channel/verify") return channelVerify(await body(request), env, db, user);
  if (m === "POST" && p === "/api/channel/config") return channelConfig(await body(request), db, user);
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
    check: {
      admin_count: admins(env).size,
      matched: isAdmin,
    },
  });
}

async function referralsRoute(db, user, env) {
  const s = await db.prepare(
    "SELECT COUNT(*) AS n, SUM(CASE WHEN credited_at IS NOT NULL THEN 1 ELSE 0 END) AS c, " +
    "COALESCE(SUM(reward_micro),0) AS e FROM referrals WHERE referrer_id=?"
  ).bind(user.id).first();
  const { results } = await db.prepare(
    "SELECT r.referred_id, r.created_at, r.credited_at, r.reward_micro, u.first_name, u.username " +
    "FROM referrals r LEFT JOIN users u ON u.tg_id=r.referred_id " +
    "WHERE r.referrer_id=? ORDER BY r.created_at DESC LIMIT 100"
  ).bind(user.id).all();
  const credited = s.c || 0;
  return json({
    link: env.MINI_APP_LINK ? env.MINI_APP_LINK + "?startapp=ref_" + user.id : "",
    total: s.n,
    credited: credited,
    pending: s.n - credited,
    earned_micro: s.e,
    list: results,
  });
}

async function aiRoute(b) {
  const q = String(b.question || "").trim().slice(0, 500);
  if (!q) throw new Problem("Type a question first.");
  return json({ answer: kbAnswer(q) });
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
  await creditReferral(db, user.id, "bot_verified");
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
    "SELECT id, chat, title, display_name, tg_chat_id, members, status, verify_code, reject_reason, " +
    "posts_per_day, post_times, teaser, regions FROM channels WHERE owner=? ORDER BY id DESC"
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

  const title = String(info.result.title || "");
  const code = "ADSC-" + randomHex(4).toUpperCase();
  await db.prepare(
    "INSERT INTO channels (owner, chat, title, display_name, tg_chat_id, members, verify_code, status, created_at) " +
    "VALUES (?,?,?,?,?,?,?,'unverified',?)"
  ).bind(user.id, chat, title, title, Number(info.result.id), members, code, now()).run();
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

async function channelConfig(b, db, user) {
  const id = Number(b.id);
  const row = await db.prepare("SELECT * FROM channels WHERE id=? AND owner=?").bind(id, user.id).first();
  if (!row) throw new Problem("Channel not found.", 404);

  const name = String(b.display_name || "").trim().slice(0, 60) || row.title || row.chat;
  const posts = Number(b.posts_per_day);
  if (![1, 2, 3].includes(posts)) throw new Problem("Choose 1, 2 or 3 posts per day.");

  const times = [...new Set(Array.isArray(b.post_times) ? b.post_times.map(String) : [])].sort();
  if (times.length !== posts) throw new Problem("Choose exactly " + posts + " posting time(s).");
  if (!times.every(t => /^([01]\d|2[0-3]):(00|30)$/.test(t))) {
    throw new Problem("Posting times must be on the half hour, like 09:30.");
  }

  const regions = [...new Set(Array.isArray(b.regions) ? b.regions.map(String) : [])]
    .filter(r => REGION_GROUPS.includes(r));
  if (!regions.length) throw new Problem("Choose at least one target audience.");

  await db.prepare(
    "UPDATE channels SET display_name=?, posts_per_day=?, post_times=?, teaser=?, regions=? WHERE id=? AND owner=?"
  ).bind(name, posts, times.join(","), b.teaser ? 1 : 0, regions.join(","), id, user.id).run();
  return json({ ok: true });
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
  if (b.action === "approve") await creditReferral(db, c.advertiser, "first_campaign");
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