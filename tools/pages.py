#!/usr/bin/env python3
"""
Write every day's index.html and the front page from the story.json files.

    python tools/pages.py
"""

import datetime
import glob
import hashlib
import html
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"]
MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August",
          "September", "Oktober", "November", "Dezember"]
HEAD = """<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title>
<meta name="description" content="%s">
<link rel="icon" href="data:image/svg+xml,%%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%%3E%%3Crect width='32' height='32' rx='8' fill='%%232f5d8a'/%%3E%%3Cpath d='M12 9v14l12-7z' fill='white'/%%3E%%3C/svg%%3E">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="%sengine/style.css?v=%s">
<meta name="version" content="%s">
</head>
"""
FOOT = "<footer>Alle Figuren sind erfunden. Die Stimmen sind computergeneriert.</footer>"


# GitHub Pages lets browsers keep a file for ten minutes. Every address carries a
# code made from the contents, so a changed file is a new address; and each page
# asks once, past the cache, whether it has been replaced itself.
FRESH = """<script type="module">
const mine = document.querySelector('meta[name="version"]').content;
try {
  const page = await (await fetch(location.pathname, { cache: "no-cache" })).text();
  const now = (/<meta name="version" content="([^"]+)"/.exec(page) || [])[1];
  if (now && now !== mine && sessionStorage.getItem("fresh") !== now && !document.querySelector('[data-playing="true"]')) {
    sessionStorage.setItem("fresh", now);
    location.reload();
  }
} catch { /* offline: this copy will do */ }
</script>
"""


# English is off until somebody turns it on; the browser remembers that
BODY = """<body data-en="off">
<script>try { if (localStorage.getItem("english") === "on") document.body.dataset.en = "on"; } catch {}</script>"""


def code(*patterns):
    """A short code that changes whenever one of the files does."""
    h = hashlib.sha256()
    for path in sorted(p for q in patterns for p in glob.glob(os.path.join(ROOT, q), recursive=True) if os.path.isfile(p)):
        with open(path, "rb") as f:
            h.update(f.read())
    return h.hexdigest()[:10]


def spoken(iso):
    d = datetime.date.fromisoformat(iso)
    return "%s, %d. %s %d" % (DAYS[d.weekday()], d.day, MONTHS[d.month - 1], d.year)


def write(path, text):
    with open(os.path.join(ROOT, path), "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


stories = []
for path in glob.glob(os.path.join(ROOT, "20??-??-??", "story.json")):
    with open(path, encoding="utf-8") as f:
        stories.append(json.load(f))
with open(os.path.abspath(__file__), encoding="utf-8") as f:
    SELF = hashlib.sha256(f.read().encode()).hexdigest()
ENGINE = code("engine/**/*.js", "engine/*.css")
MODULES = [os.path.relpath(p, ROOT).replace(os.sep, "/") for p in sorted(glob.glob(os.path.join(ROOT, "engine", "**", "*.js"), recursive=True))]
stories.sort(key=lambda s: s["date"], reverse=True)
e = html.escape

PART_JS = """{
  const [scene, timings, story] = await Promise.all([import("./%(p)s/scene.js"), import("./%(p)s/timings.js"), fetch("%(p)s/story.json?v=%(v)s").then((r) => r.json())]);
  mountLive(document.getElementById("%(p)s"), Object.assign(story, { version: "%(v)s", base: "%(p)s/" }), scene, timings);
}
"""
# closed until somebody wants to read along
READ = """<details class="read"><summary>Zum Nachlesen</summary>
<ol class="text">
%s
</ol>
</details>"""
TALK = """<h2 class="part"><small>%s</small>%s</h2>
<p class="sub gloss" lang="en">%s</p>"""


def as_text(story):
    parts = {p["from"]: (n, p["de"]) for n, p in enumerate(story.get("parts", []), 1)}
    head = lambda n: '<li class="chapter"><small>Teil %d</small>%s</li>\n' % (parts[n][0], e(parts[n][1])) if n in parts else ""
    return "\n".join(head(n) + '<li data-who="%s"><b>%s</b><p>%s</p><span class="gloss" lang="en">%s</span></li>'
                     % (e(x["s"]), e(x["s"]), e(x["de"]), e(x["en"])) for n, x in enumerate(story["lines"], 1))


def part(date, name):
    path = os.path.join(ROOT, date, name, "story.json")
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def all_of(s):
    return [x for x in (part(s["date"], "cartoon"), s, part(s["date"], "second")) if x]


for s in stories:
    tale, second = part(s["date"], "cartoon"), part(s["date"], "second")
    v = hashlib.sha256((ENGINE + SELF + code(s["date"] + "/*.js", s["date"] + "/story.json", s["date"] + "/audio/*", s["date"] + "/cartoon/**", s["date"] + "/second/**")).encode()).hexdigest()[:10]
    top = '<h1>%s</h1>\n<p class="sub gloss" lang="en">%s</p>' % (e(s["title"]), e(s["titleEn"]))
    if tale:
        top = '<h1>%s</h1>\n<p class="sub gloss" lang="en">%s</p>\n<div id="cartoon"></div>\n%s\n%s' % (
            e(tale["title"]), e(tale["titleEn"]), READ % as_text(tale), TALK % ("Das Gespräch", e(s["title"]), e(s["titleEn"])))
    more = TALK % ("Noch ein Gespräch", e(second["title"]), e(second["titleEn"])) + '\n<div id="second"></div>\n' + READ % as_text(second) if second else ""
    players = "".join(PART_JS % {"p": p, "v": v} for p, there in (("cartoon", tale), ("second", second)) if there)
    # reaches the imports inside the modules too
    imports = json.dumps({"imports": dict([("../" + m, "../" + m + "?v=" + ENGINE) for m in MODULES] + [("./" + m, "./" + m + "?v=" + v) for m in ("scene.js", "timings.js", "cartoon/scene.js", "cartoon/timings.js", "second/scene.js", "second/timings.js") if os.path.exists(os.path.join(ROOT, s["date"], m))])})
    write(s["date"] + "/index.html", HEAD % (e((tale or s)["title"]) + " · Deutsch jeden Tag", e((tale or s)["titleEn"]), "../", ENGINE, v) + """%s
<main>
<div class="top"><a href="../">← Alle Geschichten</a><button type="button" id="en" aria-pressed="false">Englisch aus</button></div>
<p class="date">%s · %s</p>
%s
<div id="scene"><noscript>Die Szene braucht JavaScript. Der Text steht unten.</noscript></div>
%s
%s
%s
</main>
<script type="importmap">%s</script>
<script type="module">
import { mountLive } from "../engine/player.js";
import * as scene from "./scene.js";
import * as timings from "./timings.js";
const story = await (await fetch("story.json?v=%s")).json();
story.version = "%s";
mountLive(document.getElementById("scene"), story, scene, timings);
%sconst en = document.getElementById("en");
const label = () => {
  const on = document.body.dataset.en === "on";
  en.textContent = on ? "Englisch an" : "Englisch aus";
  en.setAttribute("aria-pressed", String(on));
};
label();
en.addEventListener("click", () => {
  document.body.dataset.en = document.body.dataset.en === "on" ? "off" : "on";
  try { localStorage.setItem("english", document.body.dataset.en); } catch { /* not remembered, then */ }
  label();
});
</script>
%s</body>
</html>
""" % (BODY, spoken(s["date"]), e(s["level"]), top, READ % as_text(s), more, FOOT, imports, v, v, players, FRESH))

items = "\n".join('<li><a href="%s/"><time datetime="%s">%s</time><span><strong>%s</strong><br><span class="gloss" lang="en">%s</span></span></a></li>'
                  % (s["date"], s["date"], spoken(s["date"]), " · ".join(e(x["title"]) for x in all_of(s)), " · ".join(e(x["titleEn"]) for x in all_of(s))) for s in stories)
front = hashlib.sha256((ENGINE + SELF + items).encode()).hexdigest()[:10]
write("index.html", HEAD % ("Deutsch jeden Tag", "Jeden Tag ein kurzes Gespräch auf Deutsch, Niveau A2 bis B1.", "", ENGINE, front) + """%s
<main>
<h1>Deutsch jeden Tag</h1>
<p class="sub">Kurze Gespräche zum Anschauen und Mitlesen, Niveau A2 bis B1.</p>
<ul class="days">
%s
</ul>
%s
</main>
%s</body>
</html>
""" % (BODY, items, FOOT, FRESH))
print("%d stories" % len(stories))
