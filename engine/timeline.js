/*
 * When things happen in a live scene.
 *
 * A scene is a pure function of time: everything on screen is worked out from
 * one number, so seeking is just drawing a different number. Movements are cued
 * off words ("when she says Wagen"), never off seconds, so re-recording a line
 * takes its business along with it.
 */

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const lerp = (a, b, p) => a + (b - a) * p;

/**
 * A value over time. Keys are [at, value, seconds]: start moving at `at`, arrive
 * `seconds` later, 0 to jump. A key that starts before the last one has finished
 * takes over from wherever the value had got to. Values are numbers or arrays.
 */
export function track(initial, keys) {
  const list = (keys || []).slice().sort((a, b) => a[0] - b[0]);
  const isList = Array.isArray(initial);
  const mix = (a, b, p) => (isList ? a.map((v, i) => lerp(v, b[i], p)) : lerp(a, b, p));
  const steps = [];
  const at = (t) => {
    let i = steps.length - 1;
    while (i >= 0 && steps[i].at > t) i--;
    if (i < 0) return initial;
    const s = steps[i];
    return mix(s.from, s.to, s.over ? ease(clamp01((t - s.at) / s.over)) : 1);
  };
  list.forEach(([start, to, over = 0.5]) => {
    steps.push({ at: start, from: at(start), to, over });
  });
  return at;
}

/** Lay the clips end to end. `gaps[n]` is the silence before line n (one-based). */
export function buildTimeline(conversation, timings, scene) {
  const segments = [];
  // set by the page, so that a new recording is not played from the browser's cache
  const fresh = conversation.version ? "?v=" + conversation.version : "";
  let t = 0;
  const base = conversation.base || "";      // the folder the clips are in, seen from the page
  const add = (seg, words, gap) => {
    const start = t + gap;
    const end = start + words[words.length - 1][1];
    segments.push(Object.assign(seg, {
      start, end,
      words: seg.de.split(/\s+/).map((text, i) => ({
        text, start: start + words[i][0], end: start + words[i][1]
      }))
    }));
    t = end;
  };

  conversation.lines.forEach((line, i) => {
    const n = i + 1;
    add({ kind: "line", n, who: line.s, de: line.de, en: line.en,
          src: base + "audio/" + String(n).padStart(2, "0") + ".mp3" + fresh },
        timings.LINES[i], scene.gaps[n] == null ? 0.35 : scene.gaps[n]);
    scene.extras.filter((x) => x.after === n).forEach((x) => {
      add({ kind: "extra", who: x.who, de: x.de, en: x.en,
            src: base + "audio/" + x.clip + ".mp3" + fresh },
          timings.EXTRAS[x.clip], x.gap);
    });
  });

  const line = (n) => segments.find((s) => s.n === n);
  return {
    segments,
    duration: t + scene.tail,
    /** Start of line n, or of its word w (zero-based). */
    at: (n, w) => (w == null ? line(n).start : line(n).words[w].start),
    end: (n) => line(n).end,
    extra: (i) => segments.filter((s) => s.kind === "extra")[i]
  };
}

/* ---- mouths ---- */

//                 open wide round
const SHAPES = {
  a: [1, .3, 0], "ä": [.8, .6, 0], e: [.55, .6, 0], i: [.35, .9, 0], y: [.3, 0, .8],
  o: [.7, 0, .8], "ö": [.55, 0, .8], u: [.35, 0, 1], "ü": [.3, 0, 1],
  m: [0, .2, 0], b: [0, .2, 0], p: [0, .2, 0], f: [.1, .4, 0], v: [.1, .4, 0], w: [.12, .4, 0]
};
const REST = [0, 0, 0];
const OTHER = [.26, .35, 0];

/** The mouth of whoever is saying `segment`, from the letters being said. */
export function mouthAt(segment, t) {
  if (!segment) return REST;
  const word = segment.words.find((w) => t >= w.start - 0.05 && t < w.end + 0.07);
  if (!word) return REST;
  const letters = word.text.toLowerCase().replace(/[^a-zäöüß]/g, "");
  const shape = (i) => (i < 0 || i >= letters.length ? REST : SHAPES[letters[i]] || OTHER);
  const x = ((t - word.start) / (word.end - word.start)) * letters.length - 0.5;
  const i = Math.floor(x);
  return shape(i).map((v, k) => lerp(v, shape(i + 1)[k], x - i));
}
