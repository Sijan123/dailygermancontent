#!/usr/bin/env python3
"""
Write every day's index.html and the front page from the story.json files.

    python tools/pages.py
"""

import datetime
import glob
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
<link rel="stylesheet" href="%sengine/style.css">
</head>
"""
FOOT = "<footer>Lena und Jonas sind erfunden. Die Stimmen sind computergeneriert.</footer>"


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
stories.sort(key=lambda s: s["date"], reverse=True)
e = html.escape

for s in stories:
    lines = "\n".join('<li data-who="%s"><b>%s</b><p>%s</p><span class="gloss" lang="en">%s</span></li>'
                      % (e(x["s"]), e(x["s"]), e(x["de"]), e(x["en"])) for x in s["lines"])
    write(s["date"] + "/index.html", HEAD % (e(s["title"]) + " · Deutsch jeden Tag", e(s["titleEn"]), "../") + """<body>
<main>
<div class="top"><a href="../">← Alle Geschichten</a><button type="button" id="en" aria-pressed="true">Englisch an</button></div>
<p class="date">%s · %s</p>
<h1>%s</h1>
<p class="sub gloss" lang="en">%s</p>
<div id="scene"><noscript>Die Szene braucht JavaScript. Der Text steht unten.</noscript></div>
<h2>Zum Nachlesen</h2>
<ol class="text">
%s
</ol>
%s
</main>
<script type="module">
import { mountLive } from "../engine/player.js";
import * as scene from "./scene.js";
import * as timings from "./timings.js";
const story = await (await fetch("story.json")).json();
mountLive(document.getElementById("scene"), story, scene, timings);
const en = document.getElementById("en");
en.addEventListener("click", () => {
  const off = document.body.dataset.en !== "off";
  document.body.dataset.en = off ? "off" : "on";
  en.textContent = off ? "Englisch aus" : "Englisch an";
  en.setAttribute("aria-pressed", String(!off));
});
</script>
</body>
</html>
""" % (spoken(s["date"]), e(s["level"]), e(s["title"]), e(s["titleEn"]), lines, FOOT))

write("index.html", HEAD % ("Deutsch jeden Tag", "Jeden Tag ein kurzes Gespräch auf Deutsch, Niveau A2 bis B1.", "") + """<body>
<main>
<h1>Deutsch jeden Tag</h1>
<p class="sub">Kurze Gespräche zum Anschauen und Mitlesen, Niveau A2 bis B1.</p>
<ul class="days">
%s
</ul>
%s
</main>
</body>
</html>
""" % ("\n".join('<li><a href="%s/"><time datetime="%s">%s</time><span><strong>%s</strong><br><span class="gloss" lang="en">%s</span></span></a></li>'
                 % (s["date"], s["date"], spoken(s["date"]), e(s["title"]), e(s["titleEn"])) for s in stories), FOOT))
print("%d stories" % len(stories))
