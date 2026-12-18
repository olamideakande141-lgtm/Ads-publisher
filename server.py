import os, json, time, sqlite3, uuid, hmac, hashlib, urllib.parse, traceback
from aiohttp import web, ClientSession

BOT_TOKEN = os.environ["BOT_TOKEN"]
ADMINS = {int(x) for x in os.environ.get("ADMIN_IDS", "").split(",") if x.strip()}
PORT = int(os.environ.get("PORT", "8080"))
HERE = os.path.dirname(os.path.abspath(__file__))
MAX_AUTH_AGE = 86400  # seconds a Telegram login stays valid

db = sqlite3.connect(os.path.join(HERE, "adspublisher.db"), check_same_thread=False)
db.row_factory = sqlite3.Row
db.executescript("""
CREATE TABLE IF NOT EXISTS users (
  tg_id INTEGER PRIMARY KEY, first_name TEXT, username TEXT, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS campaigns (
  id INTEGER PRIMARY KEY, advertiser INTEGER NOT NULL, title TEXT NOT NULL,
  target_chat TEXT NOT NULL, url TEXT, reward_cents INTEGER NOT NULL,
  budget_cents INTEGER NOT NULL, spent_cents INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active', created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS ledger (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, amount_cents INTEGER NOT NULL,
  kind TEXT NOT NULL, ref_key TEXT NOT NULL UNIQUE, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS claims (
  user_id INTEGER NOT NULL, campaign_id INTEGER NOT NULL, created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, campaign_id));
""")


class Problem(Exception):
    def __init__(self, msg, status=400):
        self.msg, self.status = msg, status

class Exhausted(Exception):
    pass

def now():
    return int(time.time())

def ok(data):
    return web.json_response(data)

def verify_init_data(init_data: str):
    """Checks that the request really came from Telegram. Returns the user dict or None."""
    if not init_data:
        return None
    data = dict(urllib.parse.parse_qsl(init_data, keep_blank_values=True))
    received = data.pop("hash", None)
    if not received:
        return None
    check = "\n".join(f"{k}={v}" for k, v in sorted(data.items()))
    secret = hmac.new(b"WebAppData", BOT_TOKEN.encode(), hashlib.sha256).digest()
    expected = hmac.new(secret, check.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, received):
        return None
    if time.time() - int(data.get("auth_date", 0)) > MAX_AUTH_AGE:
        return None
    user = json.loads(data.get("user", "{}"))
    return user if "id" in user else None

def balance(uid):
    return db.execute("SELECT COALESCE(SUM(amount_cents),0) FROM ledger WHERE user_id=?",
                      (uid,)).fetchone()[0]

def require_admin(u):
    if u["id"] not in ADMINS:
        raise Problem("Admins only.", 403)

async def is_member(chat, uid):
    """True/False if Telegram answers, None if the check itself failed."""
    async with ClientSession() as s:
        async with s.get(f"https://api.telegram.org/bot{BOT_TOKEN}/getChatMember",
                         params={"chat_id": chat, "user_id": uid}) as r:
            data = await r.json()
    if not data.get("ok"):
        return None
    return data["result"]["status"] in ("member", "administrator", "creator")


@web.middleware
async def middleware(request, handler):
    try:
        if request.path.startswith("/api/"):
            user = verify_init_data(request.headers.get("X-Init-Data", ""))
            if not user:
                raise Problem("Open this app from Telegram.", 401)
            request["user"] = user
            with db:
                db.execute("INSERT OR IGNORE INTO users VALUES (?,?,?,?)",
                           (user["id"], user.get("first_name", ""), user.get("username"), now()))
                db.execute("UPDATE users SET first_name=?, username=? WHERE tg_id=?",
                           (user.get("first_name", ""), user.get("username"), user["id"]))
        return await handler(request)
    except Problem as p:
        return web.json_response({"error": p.msg}, status=p.status)
    except Exception:
        traceback.print_exc()
        return web.json_response({"error": "Server error."}, status=500)


async def index(request):
    return web.FileResponse(os.path.join(HERE, "index.html"))

async def me(request):
    u = request["user"]
    return ok({"id": u["id"], "first_name": u.get("first_name", ""),
               "balance_cents": balance(u["id"]), "is_admin": u["id"] in ADMINS})

async def list_campaigns(request):
    uid = request["user"]["id"]
    rows = db.execute("""
        SELECT id, title, url, target_chat, reward_cents,
               budget_cents - spent_cents AS remaining_cents,
               EXISTS(SELECT 1 FROM claims WHERE user_id=? AND campaign_id=campaigns.id) AS claimed
        FROM campaigns
        WHERE status='active' AND budget_cents - spent_cents >= reward_cents
        ORDER BY id DESC""", (uid,)).fetchall()
    return ok([{**dict(r), "claimed": bool(r["claimed"])} for r in rows])

async def my_campaigns(request):
    uid = request["user"]["id"]
    rows = db.execute("""SELECT id, title, reward_cents, budget_cents, spent_cents, status
                         FROM campaigns WHERE advertiser=? ORDER BY id DESC""", (uid,)).fetchall()
    return ok([dict(r) for r in rows])

async def create_campaign(request):
    u = request["user"]
    b = await request.json()
    title = str(b.get("title", "")).strip()[:100]
    target = str(b.get("target_chat", "")).strip()
    url = str(b.get("url", "")).strip()[:300] or None
    try:
        reward, budget = int(b["reward_cents"]), int(b["budget_cents"])
    except (KeyError, ValueError, TypeError):
        raise Problem("Reward and budget must be numbers.")
    if not title:
        raise Problem("Title is required.")
    if not (target.startswith("@") and len(target) > 3):
        raise Problem("Channel must look like @yourchannel, and the bot must be its admin.")
    if reward <= 0 or budget < reward:
        raise Problem("Budget must cover at least one reward.")
    with db:
        if balance(u["id"]) < budget:
            raise Problem("Not enough balance. Ask an admin to top up.", 402)
        db.execute("INSERT INTO ledger (user_id, amount_cents, kind, ref_key, created_at) "
                   "VALUES (?,?,?,?,?)",
                   (u["id"], -budget, "campaign_fund", f"fund:{uuid.uuid4().hex}", now()))
        cur = db.execute("INSERT INTO campaigns (advertiser, title, target_chat, url, "
                         "reward_cents, budget_cents, created_at) VALUES (?,?,?,?,?,?,?)",
                         (u["id"], title, target, url, reward, budget, now()))
    return ok({"id": cur.lastrowid})

async def claim(request):
    u = request["user"]
    b = await request.json()
    try:
        cid = int(b["campaign_id"])
    except (KeyError, ValueError, TypeError):
        raise Problem("Invalid campaign.")
    camp = db.execute("SELECT * FROM campaigns WHERE id=?", (cid,)).fetchone()
    if not camp or camp["status"] != "active":
        raise Problem("This campaign is not active.", 404)
    if db.execute("SELECT 1 FROM claims WHERE user_id=? AND campaign_id=?",
                  (u["id"], cid)).fetchone():
        raise Problem("You already claimed this.", 409)

    joined = await is_member(camp["target_chat"], u["id"])
    if joined is None:
        raise Problem("Could not verify membership. Try again later.", 503)
    if not joined:
        raise Problem("Join the channel first, then claim.", 403)

    reward = camp["reward_cents"]
    try:
        with db:
            db.execute("INSERT INTO claims VALUES (?,?,?)", (u["id"], cid, now()))
            cur = db.execute("UPDATE campaigns SET spent_cents = spent_cents + ? "
                             "WHERE id=? AND status='active' AND budget_cents - spent_cents >= ?",
                             (reward, cid, reward))
            if cur.rowcount != 1:
                raise Exhausted()
            db.execute("INSERT INTO ledger (user_id, amount_cents, kind, ref_key, created_at) "
                       "VALUES (?,?,?,?,?)",
                       (u["id"], reward, "reward", f"claim:{cid}:{u['id']}", now()))
    except sqlite3.IntegrityError:
        raise Problem("You already claimed this.", 409)
    except Exhausted:
        raise Problem("This campaign has run out of budget.", 410)
    return ok({"reward_cents": reward})

async def admin_credit(request):
    require_admin(request["user"])
    b = await request.json()
    try:
        uid, amount = int(b["user_id"]), int(b["amount_cents"])
    except (KeyError, ValueError, TypeError):
        raise Problem("User ID and amount must be numbers.")
    ref = str(b.get("reference", "")).strip()
    if not ref:
        raise Problem("A reference note is required.")
    try:
        with db:
            db.execute("INSERT INTO ledger (user_id, amount_cents, kind, ref_key, created_at) "
                       "VALUES (?,?,?,?,?)",
                       (uid, amount, "admin_credit", f"admin:{ref}", now()))
    except sqlite3.IntegrityError:
        raise Problem("That reference was already used.", 409)
    return ok({"ok": True})

async def admin_campaign_status(request):
    require_admin(request["user"])
    b = await request.json()
    status = b.get("status")
    if status not in ("active", "paused"):
        raise Problem("Status must be active or paused.")
    try:
        cid = int(b["campaign_id"])
    except (KeyError, ValueError, TypeError):
        raise Problem("Invalid campaign.")
    with db:
        cur = db.execute("UPDATE campaigns SET status=? WHERE id=?", (status, cid))
    if cur.rowcount != 1:
        raise Problem("Campaign not found.", 404)
    return ok({"ok": True})


app = web.Application(middlewares=[middleware])
app.add_routes([
    web.get("/", index),
    web.get("/api/me", me),
    web.get("/api/campaigns", list_campaigns),
    web.get("/api/my-campaigns", my_campaigns),
    web.post("/api/campaigns", create_campaign),
    web.post("/api/claim", claim),
    web.post("/api/admin/credit", admin_credit),
    web.post("/api/admin/campaign-status", admin_campaign_status),
])

if __name__ == "__main__":
    web.run_app(app, port=PORT)
