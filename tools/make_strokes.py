# Gộp dữ liệu nét chữ (hanzi-writer-data) của mọi chữ Hán trong bài học thành app/strokes.json
import json, subprocess, os, urllib.request, concurrent.futures as cf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
js = open(os.path.join(ROOT, "docs", "content.js"), encoding="utf-8").read()
data = json.loads(subprocess.check_output(["node","-e","global.window={};"+js+";process.stdout.write(JSON.stringify(window.COURSE))"], encoding="utf-8"))
chars = sorted({c for l in data["lessons"] for w in l["words"] for c in w[0] if '一' <= c <= '鿿'})
def get(c):
    url = "https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/" + urllib.request.quote(c) + ".json"
    try:
        d = json.loads(urllib.request.urlopen(url, timeout=30).read())
        return c, {"strokes": d["strokes"], "medians": d["medians"]}
    except Exception as e:
        print("fail", c, e); return c, None
out = {}
with cf.ThreadPoolExecutor(8) as ex:
    for c, d in ex.map(get, chars):
        if d: out[c] = d
json.dump(out, open(os.path.join(ROOT, "docs", "strokes.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(chars), "chars,", len(out), "ok")
