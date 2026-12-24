#!/usr/bin/env node
/*
 * Look at a day and play it from start to end in Chromium.
 *
 *     node tools/check.mjs 2026-12-24
 *     node tools/check.mjs 2026-12-25 --silent             pictures only, before the voices exist
 *     node tools/check.mjs 2026-12-24 --part cartoon       only the cartoon; the others are "scene" and "second"
 *     node tools/check.mjs 2026-12-24 --at 4:6,9:2,31.5    these moments instead: line:word or seconds
 *
 * Serves the repo as GitHub Pages does, under /dailygermancontent/, and saves
 * into screenshots/<day>/ (git-ignored). Exits 1 if anything is wrong. --silent
 * makes up timings from the length of the text; it exits 2, because a day that
 * has only been checked that way must not be published. Needs Playwright.
 */

import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "/dailygermancontent/";
const args = process.argv.slice(2);
const day = args[0];
const silent = args.includes("--silent");
const moments = args.includes("--at") ? args[args.indexOf("--at") + 1].split(",") : null;
if (!/^\d{4}-\d\d-\d\d$/.test(day || "")) {
  console.error("Usage: node tools/check.mjs 2026-12-24 [--silent] [--at 4:6,31.5]");
  process.exit(1);
}

const problems = [], notes = [];
/* A day is a cartoon in <date>/cartoon/, a conversation in <date>/ and perhaps a second one. */
const PARTS = [{ name: "", dir: day + "/", root: "#scene" }, { name: "cartoon-", dir: day + "/cartoon/", root: "#cartoon" },
  { name: "second-", dir: day + "/second/", root: "#second" }]
  .filter((p) => existsSync(join(ROOT, p.dir, "story.json")) && (!args.includes("--part") || p.root === "#" + args[args.indexOf("--part") + 1]));
const story = JSON.parse(readFileSync(join(ROOT, day, "story.json"), "utf8"));

/* ---- timings and clips for --silent ---- */

function guess(text) {
  let t = .1;
  return text.split(/\s+/).map((word) => {
    const start = t;
    t += .1 + .062 * word.replace(/[^\p{L}\d]/gu, "").length;
    const said = [Number(start.toFixed(3)), Number(t.toFixed(3))];
    t += /[.!?:]$/.test(word) ? .42 : /,$/.test(word) ? .25 : .013;
    return said;
  });
}
const guessed = {
  LINES: story.lines.map((l) => guess(l.de)),
  EXTRAS: Object.fromEntries(Object.entries(story.extras || {}).map(([k, x]) => [k, guess(x.de)]))
};
function silence(name) {
  const words = /^\d+$/.test(name) ? guessed.LINES[Number(name) - 1] : guessed.EXTRAS[name];
  const rate = 8000, size = Math.round((words[words.length - 1][1] + .45) * rate), wav = Buffer.alloc(44 + size, 128);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + size, 4); wav.write("WAVEfmt ", 8); wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate, 28);
  wav.writeUInt16LE(1, 32); wav.writeUInt16LE(8, 34); wav.write("data", 36); wav.writeUInt32LE(size, 40);
  return wav;
}

/* ---- a small copy of GitHub Pages ---- */

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".mp3": "audio/mpeg" };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const send = (type, body) => {
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (!range) return res.writeHead(200, { "content-type": type, "content-length": body.length, "accept-ranges": "bytes" }).end(body);
    const from = Number(range[1]), to = range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
    res.writeHead(206, { "content-type": type, "content-range": "bytes " + from + "-" + to + "/" + body.length, "content-length": to - from + 1 }).end(body.subarray(from, to + 1));
  };
  if (silent && path === BASE + day + "/timings.js") {
    return send(TYPES[".js"], Buffer.from("export const LINES = " + JSON.stringify(guessed.LINES) + ";\nexport const EXTRAS = " + JSON.stringify(guessed.EXTRAS) + ";\n"));
  }
  const clip = silent && new RegExp("^" + BASE + day + "/audio/(.+)\\.mp3$").exec(path);
  if (clip) return send("audio/wav", silence(clip[1]));
  let file = path.startsWith(BASE) ? normalize(join(ROOT, path.slice(BASE.length))) : "";
  if (file !== ROOT && !file.startsWith(ROOT + sep) && file !== ROOT + sep) file = "";
  if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!file || !existsSync(file)) return res.writeHead(404).end("not found");
  send(TYPES[extname(file)] || "application/octet-stream", readFileSync(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = "http://127.0.0.1:" + server.address().port;

/* ---- the browser ---- */

const out = join(ROOT, "screenshots", day);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });

async function open(path, options) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const mine = (url) => !url || url.startsWith(origin) || url.startsWith("blob:");
  // Google's fonts may be out of reach from here; that is worth a note, not a failure
  const report = (url, text) => (mine(url) ? problems : notes).push(path + ": " + text);
  page.on("console", (m) => { if (m.type() === "error") report(m.location().url, "console: " + m.text()); });
  page.on("pageerror", (e) => problems.push(path + ": " + e.message));
  page.on("requestfailed", (r) => { if (r.failure()?.errorText !== "net::ERR_ABORTED") report(r.url(), "failed: " + r.url() + " " + r.failure()?.errorText); });
  page.on("response", (r) => { if (r.status() >= 400) report(r.url(), r.status() + ": " + r.url()); });
  await page.addInitScript(() => {
    /* Which file each blob came from, and how far each was really played. */
    const from = new WeakMap(), names = new Map(), heard = (window.__heard = {});
    const blob = Response.prototype.blob, create = URL.createObjectURL;
    Response.prototype.blob = async function () { const b = await blob.call(this); from.set(b, this.url); return b; };
    URL.createObjectURL = function (b) { const url = create.call(URL, b); names.set(url, from.get(b)); return url; };
    const Real = window.Audio;
    window.Audio = function (...a) {
      const audio = new Real(...a);
      const note = () => {
        if (audio.muted || !audio.volume) return;
        const src = (names.get(audio.src) || audio.src).split("?")[0], h = heard[src] || (heard[src] = { from: Infinity, to: 0 });
        h.from = Math.min(h.from, audio.currentTime); h.to = Math.max(h.to, audio.currentTime);
      };
      ["playing", "timeupdate", "pause", "ended"].forEach((e) => audio.addEventListener(e, note));
      return audio;
    };
  });
  await page.goto(origin + BASE + path);
  await page.evaluate(() => document.fonts.ready);
  return page;
}
const ready = (page) => page.waitForSelector(".live svg", { timeout: 15000 }).then(() => true, () => { problems.push("the scene never appeared"); return false; });
const seek = (page, part, t) => page.$eval(part.root + ' [data-r="seek"]', (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, t);
async function wide(page, name) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (over > 0) problems.push(name + ": " + over + " px wider than the screen");
}

/* ---- pictures ---- */

async function check(part) {
  const page = await open(day + "/", { viewport: { width: 1312, height: 1000 } });
  await ready(page);
  if (!(await page.waitForSelector(part.root + " .live svg", { timeout: 15000 }).catch(() => null))) return problems.push(part.root + " never appeared");
  const segments = await page.evaluate(async (dir) => {
    const from = (f) => new URL(dir + f, document.baseURI).href;
    const [{ buildTimeline }, scene, timings, story] = await Promise.all([
      import(new URL("../engine/timeline.js", document.baseURI).href), import(from("scene.js")), import(from("timings.js")), fetch(from("story.json")).then((r) => r.json())]);
    const bad = [];
    story.lines.forEach((l, i) => {
      const w = timings.LINES[i] || [];
      if (w.length !== l.de.split(/\s+/).length) bad.push("line " + (i + 1) + ": " + w.length + " timed words");
      w.forEach(([a, b], k) => { if (!(b > a) || (k && a < w[k - 1][0])) bad.push("line " + (i + 1) + " word " + k + ": bad timing"); });
    });
    if (timings.LINES.length !== story.lines.length) bad.push(timings.LINES.length + " timed lines for " + story.lines.length);
    const T = buildTimeline(story, timings, scene);
    if (scene.sounds) {
      const { BEDS, CUES, cue } = await import(new URL("../engine/sounds.js", document.baseURI).href), s = scene.sounds(T);
      s.beds.forEach(([k, a, b, v]) => { if (!BEDS[k] || !(b > a) || !(v > 0 && v < 1)) bad.push("sound bed " + [k, a, b, v]); });
      s.cues.forEach(([k, a, v]) => { if (!CUES[k] || !(a >= 0 && a <= T.duration) || !(v > 0 && v <= 1)) bad.push("sound " + [k, a, v]); });
      new Set([...s.beds, ...s.cues].map((x) => x[0])).forEach((k) => {
        const x = BEDS[k] ? BEDS[k](44100) : cue(k, 44100), peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
        if (!(peak > .1 && peak < 1) || x.some(Number.isNaN)) bad.push("sound " + k + " is broken, peak " + peak);
      });
    }
    const parts = (story.parts || []).map((p) => {
      const i = T.segments.findIndex((s) => s.n === p.from), quiet = i < 0 ? 0 : T.segments[i].start - (i ? T.segments[i - 1].end : 0);
      if (quiet < 2.4) bad.push("part at line " + p.from + ": only " + quiet.toFixed(1) + " s before it, its title needs 2.4");
      return i < 0 ? 0 : T.segments[i].start - 1.2;
    });
    if (parts.length && story.parts[0].from !== 1) bad.push("the first part must start at line 1");
    return { bad, parts, duration: T.duration, list: T.segments.map((s) => ({ n: s.n, src: s.src, start: s.start, end: s.end, words: s.words })) };
  }, part.dir.slice(day.length + 1));
  problems.push(...segments.bad.map((b) => part.name + b));
  const twice = await page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
    return ids.filter((id, i) => ids.indexOf(id) !== i);
  });
  // the bare story.json is this script's own request
  const stale = await page.evaluate(() => performance.getEntriesByType("resource").map((r) => r.name)
    .filter((u) => u.startsWith(location.origin) && /\.(js|css|json|mp3)$/.test(u) && !u.endsWith("/story.json")));
  if (stale.length) problems.push("no version code, run tools/pages.py: " + stale.join(", "));
  if (twice.length) problems.push("ids used twice: " + twice.join(", "));

  /* Arms, ten times a second: no elbow folded into a sharp V, and no two idle
     hands of one person left lying on each other. */
  if (part.root !== "#cartoon") problems.push(...await page.evaluate(([T, root]) => {
    const seek = document.querySelector(root + ' [data-r="seek"]'), worst = new Map(), since = {};
    const where = (t) => { const s = T.list.filter((x) => x.start <= t).pop(); return s ? "line " + s.n + " at " + t.toFixed(1) + " s" : t.toFixed(1) + " s"; };
    const note = (key, bad, t, text) => { const old = worst.get(key); if (!old || bad > old[0]) worst.set(key, [bad, text + ", " + where(t)]); };
    for (let t = 0; t < T.duration; t += .1) {
      seek.value = t; seek.dispatchEvent(new Event("input", { bubbles: true }));
      for (const who of ["Jonas", "Lena"]) {
        const part = (k) => document.querySelector(root + ' [data-f="' + who + '"] [data-k="' + k + '"]');
        const line = T.list.filter((x) => x.start <= t).pop()?.n, at = [], busy = [];
        for (const s of ["N", "F"]) {
          const q = part("sleeve" + s).getAttribute("d").match(/-?[\d.]+/g).map(Number);
          const [sx, sy, , , ex, ey] = q, [wx, wy] = q.slice(-2);
          const a = Math.abs(Math.atan2(sy - ey, sx - ex) - Math.atan2(wy - ey, wx - ex)) * 180 / Math.PI, bend = Math.min(a, 360 - a);
          if (bend < 62) note(who + s + line, 90 - bend, t, who + "'s elbow is folded to " + bend.toFixed(0) + " degrees");
          at.push(part("hand" + s).getAttribute("transform").match(/-?[\d.]+/g).map(Number));
          busy.push(["open", "rest", "point"].every((g) => part("hand" + s).querySelector('[data-k="' + g + '"]').style.display === "none"));
        }
        const gap = Math.hypot(at[0][0] - at[1][0], at[0][1] - at[1][1]);
        since[who] = gap < 45 && !busy[0] && !busy[1] ? (since[who] || 0) + 1 : 0;      // passing each other is fine
        if (since[who] > 5) note(who + line, 45 - gap, t, who + "'s hands lie on each other");
      }
    }
    return [...worst.values()].map((x) => x[1]);
  }, [segments, part.root]));

  // the picture at its own size, so that small faults show
  await page.addStyleTag({ content: "main{max-width:1312px!important}.live-stage{width:1280px}.live-big{display:none!important}" });
  const shots = moments
    ? moments.map((m) => {
        const [a, w] = m.split(":").map(Number), s = segments.list.find((x) => x.n === a);
        return ["at-" + m.replace(":", "-"), m.includes(":") ? s.words[w].start + .3 : a];
      })
    : segments.list.map((s) => [s.n ? "line-" + String(s.n).padStart(2, "0") : "extra-" + s.src.replace(/\W+/g, "-"), s.start + (s.end - s.start) * .6]);
  if (!moments) shots.unshift(["start", 0]), shots.push(["end", segments.duration - .5], ...segments.parts.map((t, i) => ["part-" + (i + 1), t]));
  for (const [name, t] of shots) {
    await seek(page, part, t);
    await page.locator(part.root + " .live-stage").screenshot({ path: join(out, part.name + name + ".png") });
  }
  await page.context().close();
  if (moments) return;

  /* ---- the performance ---- */
  const play = await open(day + "/", { viewport: { width: 1000, height: 900 } });
  await ready(play);
  await play.waitForSelector(part.root + " .live-big", { timeout: 15000 });
  await play.waitForTimeout(500);
  await play.click(part.root + " .live-big");
  const limit = segments.duration * 1.5 + 20;
  const ended = await play.waitForSelector(part.root + " .live-words", { timeout: limit * 1000 }).then(() => true, () => false);
  if (!ended) problems.push(part.name + "did not reach the end within " + limit.toFixed(0) + " s, stopped at " + await play.textContent(part.root + ' [data-r="time"]'));
  const heard = await play.evaluate(() => window.__heard);
  segments.list.forEach((s) => {
    const src = part.dir + s.src, h = heard[origin + BASE + src], last = s.end - s.start;
    if (!h) problems.push(src + " was never played");
    else if (h.from > .3 || h.to < last - .3) problems.push(src + " played only " + h.from.toFixed(1) + "-" + h.to.toFixed(1) + " of " + last.toFixed(1) + " s");
  });
  console.log("%s: %s clips, %s s", part.dir, segments.list.length, segments.duration.toFixed(1));
  await play.context().close();

}

async function pages() {
  const front = await open("", { viewport: { width: 1000, height: 700 } });
  if (!(await front.$('a[href="' + day + '/"]'))) problems.push("the front page has no link to " + day);
  await wide(front, "front page");
  await front.screenshot({ path: join(out, "front.png"), fullPage: true });
  await front.context().close();

  const small = await open(day + "/", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ready(small);
  await small.waitForTimeout(500);
  for (const part of PARTS) { await seek(small, part, 14); }
  await wide(small, "phone");
  await small.screenshot({ path: join(out, "phone.png"), fullPage: true });
  await small.context().close();
}

// side by side, so that two scenes take no longer than one
await Promise.all([...PARTS.map(check), ...(moments ? [] : [pages()])]);
await browser.close();
server.close();

[...new Set(notes)].forEach((n) => console.log("note   " + n));
[...new Set(problems)].forEach((p) => console.log("ERROR  " + p));
console.log("Pictures in " + out);
if (problems.length) process.exit(1);
if (silent) {
  console.log("Silent preview only: make the voices and check again before publishing.");
  process.exit(2);
}
if (!moments) console.log("All checks passed.");
