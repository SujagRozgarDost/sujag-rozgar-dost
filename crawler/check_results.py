import json, urllib.request, re, datetime
src = json.load(open("crawler/results-sources.json"))["sources"]
out = []
for s in src:
    try:
        req = urllib.request.Request(s["url"], headers={"User-Agent": "Mozilla/5.0"})
        html = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
        text = re.sub("<[^>]+>", " ", html)
        for m in re.finditer(r"(.{0,60}(result|interview|shortlist).{0,60})", text, re.I):
            t = " ".join(m.group(1).split())
            if len(t) > 25:
                out.append({"source": s["name"], "url": s["url"], "text": t[:140]})
    except Exception as e:
        print(s["name"], e)
json.dump({"updated": datetime.date.today().isoformat(), "results": out[:50]},
          open("results.json", "w"), ensure_ascii=False, indent=1)
print(len(out))
