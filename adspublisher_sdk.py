import asyncio, json, urllib.parse, urllib.request
from aiogram import Bot, Dispatcher, types
from aiogram.filters import Command
from aiogram.utils.keyboard import InlineKeyboardBuilder

API = "https://ads-publisher.viniciusjr123-2-2.workers.dev"
PUB_KEY = "PASTE_YOUR_PUBLISHER_KEY"
BOT_TOKEN = "PASTE_YOUR_BOT_TOKEN"

def _get(path, params):
    url = API + path + "?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=10) as r:
        return json.loads(r.read().decode())

def _post(path, data):
    req = urllib.request.Request(API + path, data=json.dumps(data).encode(),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=10) as r:
        return json.loads(r.read().decode())

def get_ad(viewer_id, country="XX"):
    return _get("/sdk/ad", {"key": PUB_KEY, "viewer": str(viewer_id), "country": country}).get("ad")

def confirm_view(ad, viewer_id):
    return _post("/sdk/impression", {"key": PUB_KEY, "ad_id": ad["id"],
                                     "viewer": str(viewer_id), "token": ad["token"]})

dp = Dispatcher()

@dp.message(Command("ads"))
async def show_ad(m: types.Message):
    ad = await asyncio.to_thread(get_ad, m.from_user.id)
    if not ad:
        return await m.answer("No ads right now. Check back later.")
    kb = InlineKeyboardBuilder()
    kb.button(text="Open", url=ad["url"])
    text = ad["title"] + ("\n\n" + ad["body"] if ad.get("body") else "")
    await m.answer(text, reply_markup=kb.as_markup())
    await asyncio.to_thread(confirm_view, ad, m.from_user.id)  # counts the view only after it was shown

async def main():
    bot = Bot(token=BOT_TOKEN)
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())