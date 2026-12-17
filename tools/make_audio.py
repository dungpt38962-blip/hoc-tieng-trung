# Tạo file âm thanh giọng chuẩn cho mọi chữ/câu trong app/content.js
import asyncio, hashlib, json, re, subprocess, sys, os
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "docs")
OUT = os.path.join(APP, "audio")
os.makedirs(OUT, exist_ok=True)

js = open(os.path.join(APP, "content.js"), encoding="utf-8").read()
data = json.loads(subprocess.check_output(
    ["node", "-e", "global.window={};" + js + ";process.stdout.write(JSON.stringify(window.COURSE))"],
    encoding="utf-8"))

F = "zh-CN-XiaoxiaoNeural"   # giọng nữ chuẩn
M = "zh-CN-YunxiNeural"      # giọng nam chuẩn
jobs = {}  # key -> (text, voice, rate)

def add(text, voice=F, slow=False):
    key = ("M:" if voice == M else "") + text
    jobs.setdefault(key, (text, voice, "-20%" if slow else "-5%"))

for p in data["pron"]:
    for t in p.get("tones", []):
        for e in t["ex"]: add(e[0], slow=True)
    for g in p.get("groups", []):
        for it in g["items"]: add(it[1], slow=True)
    for r in p.get("rules", []):
        for x in r["x"]: add(x[0], slow=True)
for l in data["lessons"]:
    for w in l["words"]: add(w[0], slow=True)
    for pt in l["patterns"]:
        for x in pt["x"]: add(x[0])
    for d in l["dialog"]: add(d[1], M if d[0] == "B" else F)

def fname(key):
    return hashlib.md5(key.encode("utf-8")).hexdigest()[:12] + ".mp3"

async def one(sem, key, text, voice, rate):
    path = os.path.join(OUT, fname(key))
    if os.path.exists(path) and os.path.getsize(path) > 500: return
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate=rate).save(path)
                return
            except Exception as e:
                print("retry", text, e, file=sys.stderr); await asyncio.sleep(2)

async def main():
    sem = asyncio.Semaphore(6)
    await asyncio.gather(*[one(sem, k, *v) for k, v in jobs.items()])
    m = {k: fname(k) for k in jobs}
    json.dump(m, open(os.path.join(APP, "audio-map.json"), "w", encoding="utf-8"), ensure_ascii=False)
    print(len(m), "files")

asyncio.run(main())
