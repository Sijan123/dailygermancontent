/*
 * Das siebte Schaf.
 *
 * The card counts the sheep, and one place stays empty. When the seventh jumps at last, we see
 * what the first six are doing over there. In the end the sheep counts the child.
 */

import { toon, toonPuppet, sheep, sheepPuppet, dog, dogPuppet } from "../../engine/toons.js";
import { track, lerp } from "../../engine/timeline.js";
import * as dream from "../../engine/places/dreams.js";

export const gaps = { 1: 2.7, 2: .8, 3: .8, 4: 1, 5: .9, 6: 1, 7: 3, 8: .8, 9: 1, 10: .7, 11: 1.1, 12: 1.3, 13: 1.2, 14: 3.4, 15: .8, 16: .7, 17: .6, 18: .7, 19: .6, 20: .8, 21: .9, 22: 3, 23: .5, 24: 1, 25: 1.9, 26: 1, 27: 1.1, 28: .9, 29: 2.2, 30: .5, 31: .8, 32: 1.4 };
export const tail = 6;
export const extras = [];
export const words = [
  ["das Schaf, die Schafe", "sheep (one, several)"], ["der Zaun", "fence"], ["die Wiese", "meadow"], ["zählen (sie zählt)", "to count (she counts)"], ["springen (es ist gesprungen)", "to jump (it jumped)"], ["wach, müde", "awake, tired"], ["gähnen", "to yawn"], ["das siebte Schaf", "the seventh sheep"],
  ["Bist du nicht müde? – Doch. Sehr.", "Aren't you tired? – Yes, I am. Very."], ["So geht das nicht weiter!", "This can't go on!"], ["Geht es bald weiter?", "Will things be moving soon?"]
];

const base = { hip: -76, blush: "#dd7f63", hat: "#e9788a", hatDark: "#a8405a" };
const LOOKS = {
  Tilda: { ...base, size: .74, skin: "#d59a74", blush: "#c9604a", hair: "#3a2530", style: "bun", fringe: false, coat: "#f0c04e", dark: "#b07f22", lit: "#ffe59a", trim: "#fff6e0", trousers: "#7a9ed0", boots: "#d9685a", hand: "#d59a74", scarf: "#fff6e0" },
  "Bäcker": { ...base, size: .82, skin: "#edc09c", hair: "#8a4a2a", style: "short", moustache: "#8a4a2a", coat: "#f7f3ea", dark: "#a9a08c", lit: "#ffffff", trim: "#d9574a", trousers: "#5b6b86", boots: "#4a3a3a", hand: "#edc09c", scarf: "#d9574a" },
  Lehrerin: { ...base, size: .84, skin: "#8f5f42", blush: "#b5573a", hair: "#2a1a1c", style: "long", glasses: true, fringe: false, coat: "#3f8f86", dark: "#22564f", lit: "#86cdbf", trim: "#f0c86a", trousers: "#3a3a5a", boots: "#6b3a4a", hand: "#8f5f42", scarf: "#f0c86a" }
};
const PEOPLE = Object.keys(LOOKS), [TILDA, BAKER, TEACHER] = PEOPLE;
const TONES = ["#4f8fa8", "#c9574a", "#5d9a68", "#8a6bb0", "#d98a2e", "#3f7fa8", "#e8702a", "#c4527a", "#4d9088", "#7a6bc0", "#b5762e", "#5a7fc0"];
const NAMES = TONES.map((_, i) => (i === 6 ? "Schaf sieben" : i === 7 ? "Schaf acht" : "Schaf" + (i + 1))), SEVEN = 6;

const TOQUE = '<g transform="rotate(-6)"><path d="M-46,-50C-84,-78 -58,-124 -28,-112C-18,-140 32,-140 36,-112C66,-122 84,-82 50,-52Z" fill="#fff" stroke="#b9b0a0" stroke-width="3"/><path d="M-50,-66Q2,-46 54,-68L50,-34Q2,-18 -48,-32Z" fill="#fffaf0" stroke="#b9b0a0" stroke-width="3"/><path d="M-20,-70V-96M4,-66V-100M28,-70V-96" stroke="#d9d2c2" stroke-width="4" stroke-linecap="round"/></g>';
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
const MINI = '<g><circle cx="-13" cy="-11" r="7.500" fill="#f9f4ea"/><circle cx="13" cy="-11" r="7.500" fill="#f9f4ea"/><circle r="21" fill="#f9f4ea"/></g>';
const LOG = '<g data-s="log"><rect x="-252" y="-52" width="504" height="104" rx="22" fill="#fffdf8" stroke="#5a5fa8" stroke-width="5"/><text data-s="night" x="-232" y="-16" font-size="26" fill="#3a3f80" ' + FONT + '></text>' + TONES.slice(0, 7).map((c, i) => '<g transform="translate(' + (-210 + i * 70) + ',20)"><circle r="24" fill="#e6e8f6"/><text y="10" font-size="28" text-anchor="middle" fill="#b0b4d6" ' + FONT + '>' + (i === SEVEN ? "?" : "") + '</text><g data-s="tick' + i + '"><circle r="24" fill="' + c + '"/><circle r="24" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><text y="11" font-size="31" text-anchor="middle" fill="#fff" ' + FONT + '>' + (i + 1) + '</text></g></g>').join("") + '</g>';
/* What the sheep counts: one child. */
const KID = '<g data-s="kid"><circle r="66" fill="#fffdf8" stroke="#e8702a" stroke-width="6"/><circle cx="-26" cy="-34" r="15" fill="#3a2530"/><circle cy="4" r="38" fill="#d59a74"/><path d="M-39,4C-44,-34 -20,-46 4,-44C30,-42 44,-22 38,2C28,-14 10,-18 -8,-16C-24,-14 -34,-8 -39,4Z" fill="#3a2530"/><path d="M-20,8Q-13,15 -6,8M10,8Q17,15 24,8" fill="none" stroke="#2c1b14" stroke-width="4" stroke-linecap="round"/><path d="M-6,24Q4,31 13,23" fill="none" stroke="#6b2a22" stroke-width="4" stroke-linecap="round"/><g transform="translate(52,-46)"><circle r="25" fill="#e8702a" stroke="#fff" stroke-width="4"/><text y="12" font-size="34" text-anchor="middle" fill="#fff" ' + FONT + '>1</text></g></g>';

export function draw() {
  const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>', who = (w) => toon(w, LOOKS[w]).replace('<g data-t="hat">', (w === BAKER ? TOQUE : "") + '<g data-t="hat">');
  const flock = NAMES.map((name, i) => g("s" + i, sheep(name, i + 1, TONES[i])));
  return '<defs>' + dream.PAINT + '</defs><g data-s="world">' + dream.BACK + flock.filter((_, i) => i !== SEVEN).reverse().join("") + flock[SEVEN] + g("p1", who(BAKER)) + g("p2", who(TEACHER)) + g("dogAt", dog()) + g("p0", who(TILDA)) + dream.FRONT +
    '<g data-s="puffs" fill="#fff">' + '<circle r="20"/>'.repeat(12) + '</g><g data-s="zs" fill="#fff" stroke="#4a4f90" stroke-width="5" paint-order="stroke" text-anchor="middle" ' + FONT + '>' + '<text font-size="34">Z</text>'.repeat(12) + '</g>' + KID + '<g data-s="label"></g></g>' + dream.EDGE + LOG + '<rect data-s="cut" width="1280" height="720" fill="#0b0f2a"/>';
}

const STOP = 590, LANE = 618, QUEUE = [296, 140, -16, -172, -328], FLY = .95, LEAP = 280;
/* The moments both the picture and the sound need. */
function marks(T) {
  const at = T.at, end = T.end;
  return {
    shut: at(1, 7), dream: at(2) - .55, jumps: [6, 7, 8, 9, 10, 11].map((w) => at(2, w) - .22), bed: at(4) - .4, no: at(5) - .45, awake: at(6) - .35, night2: at(7) - 2.6, plea: at(7) + .4, back: at(7, 8) - .3, town: at(11) - .5, day: at(12) - .5, yawns: [at(12, 5), at(12, 7), at(12, 11)],
    night4: at(14) - 3, look: at(21) - .4, run: at(24, 4) + .1, off: at(24, 6) - .1, land: at(25) - .55, soft: at(25, 3), rest: at(27) - .45, flock: [0, 1, 2, 3, 4].map((i) => at(27, 1) + i * .62), dim: at(27, 5) + 1.35, late: at(29) - 1.5, one: at(31, 3) + .1, asleep: at(32, 1), end: end(32)
  };
}

export const sounds = (T) => {
  const at = T.at, m = marks(T);
  return {
    beds: [["clock", 0, m.dream, .16], ["night", m.dream, m.bed, .13], ["clock", m.bed, m.no, .14], ["night", m.no, m.awake, .13], ["clock", m.awake, m.back, .18], ["night", m.back, m.day, .13], ["birds", m.day, m.night4, .13], ["night", m.night4, m.land, .13], ["wind", m.land, m.rest, .06], ["night", m.rest, m.late, .1], ["wind", m.late, T.duration, .05]],
    cues: [["page", m.shut, .12], ...m.jumps.flatMap((j) => [["hop", j, .28], ["grass", j + FLY - .05, .22]]), ["paws", at(3, 1), .2], ["paws", at(3, 3), .2], ["baa", at(3, 9) + .5, .3], ["baa", at(5) - .35, .12], ["yawn", at(6, 7), .16], ["baa", at(8, 1) + .75, .12],
      ...[8, 9, 10, 11, 13].map((w) => ["dot", at(9, w), .22]), ["baa", at(9, 13) + .55, .16], ["click", at(11, 5), .25], ["click", at(11, 7), .25], ["click", at(11, 10), .25], ...m.yawns.map((y) => ["yawn", y, .32]), ...[0, .4, .8, 1.2, 1.6].map((d) => ["grass", m.night4 + 1 + d, .16]), ["grass", at(21, 1), .16],
      ...[0, 1, 2, 3, 4, 5, 6].map((w) => ["dot", at(24, w), .3]), ["hop", m.off, .4], ["gust", m.off + .4, .22], ["fluff", m.soft, .5], ["fluff", m.soft + .62, .25], ["musicbox", at(25, 8), .16],
      ...m.flock.flatMap((j) => [["hop", j, .22]]), ...[0, .5, 1, 1.5, 2, 2.5].map((d) => ["click", m.dim + d, .22]), ["musicbox", m.late + .2, .15], ["dot", m.one, .3], ["purr", at(32, 5), .22], ["musicbox", m.end + .3, .2], ["purr", m.end + 1.6, .16]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => { const p = clamp(x); return p * p * (3 - 2 * p); };
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, x, y, more) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (more || ""));
  const placeAt = (t) => t < m.dream || between(t, m.bed, m.no) || between(t, m.awake, m.back) ? "bed" : between(t, m.town, m.night4) || between(t, m.dim, m.late) ? "town" : between(t, m.land, m.rest) || t >= m.late ? "clouds" : "meadow";

  /* ---- the flock ---- */
  /* A leap from LEAP/2 before the fence to LEAP/2 behind it, beginning at j. */
  const leap = (t, j, y = LANE) => { const p = (t - j) / FLY, x = dream.FENCE - LEAP / 2 + p * LEAP; return { x, y, hop: p > 0 && p < 1 ? Math.sin(p * Math.PI) * 168 : 0, step: p > 0 && p < 1 ? 0 : 1, lean: p > 0 && p < 1 ? lerp(-20, 22, p) : 0, stride: x * .05 }; };
  const BEDS = [[176, 596, .84, 1], [352, 566, .74, 1], [902, 566, .74, -1], [1066, 600, .84, -1], [1222, 566, .76, -1], [40, 570, .74, 1]];
  const sevenX = track(-140, [[at(3) - .3, STOP, at(3, 5) - at(3) + .5], [m.look, 536, .8], [at(24) - .5, 500, 1], [m.run, dream.FENCE - LEAP / 2, m.off - m.run]]);
  const seven = {
    eyes: track(1, [[at(3, 5), .6, .4], [at(4), .55, 0], [at(5, 1), .3, .3], [end(5) + .2, .55, .3], [m.back, .5, 0], [at(8, 1), .28, .3], [at(9), .5, .4], [m.night4, .5, 0], [at(15), .7, .3], [at(18), .25, .4], [end(18) + .2, .6, .3], [at(20), .85, .3], [at(20, 8), 1, .3], [at(21), .8, .3], [at(23), 1, .15], [at(23, 1), .7, .3], [at(24), .9, .3], [m.off, 1.05, .1], [m.soft, 1, 0], [m.late, .75, 0], [at(31), .55, .3], [m.one + .3, .3, .7], [m.asleep - .5, .04, .8]]),
    tilt: track(0, [[at(3, 5), 8, .4], [at(5), -4, .3], [at(5, 1), 6, .3], [at(8), -4, .3], [at(8, 1), 7, .3], [at(15, 6), -8, .4], [at(18), 12, .4], [at(20), -6, .3], [at(20, 5), 5, .3], [at(20, 11), -8, .3], [at(20, 13), 6, .3], [at(23), -10, .2], [at(23, 1), 4, .3], [at(24), 0, .3], [m.soft, 12, .2], [m.soft + .7, -4, .4], [at(26), -8, .3], [at(26, 5), 6, .3], [at(26, 9), 10, .4], [m.late, -6, 0], [at(29, 1), 4, .3], [at(31), -4, .3], [m.one + .4, 12, 1]]),
    brow: track(.3, [[at(3, 5), -.4, .3], [at(4), -.3, 0], [at(15), .6, .3], [at(18), -.6, .3], [at(20), .8, .3], [at(20, 11), 1.6, .3], [at(23), 1.8, .15], [at(23, 1), .2, .3], [m.off, 1.6, .1], [at(26), 1.8, .2], [m.late, .4, 0], [m.one, .2, .3]]),
    smile: track(0, [[at(20, 11), -1, .3], [at(23, 2), .4, .3], [at(26), 1, .3], [m.late, 0, 0], [m.one, .8, .4]]),
    lookX: track(.6, [[at(3, 6), 1, .3], [at(5), .3, .3], [m.back, .4, 0], [m.night4, .7, 0], [at(20), 1, .3], [at(26), 1, .2]]), lookY: track(0, [[at(20, 4), .3, .3], [m.off, -.2, .1], [m.late, 0, 0], [m.one, .2, .3]])
  };
  /* When its head is turned round to look at Tilda. */
  const turned = [[at(15) + .3, at(20, 4) - .1], [at(26, 3), at(26, 6)]];

  /* ---- Tilda and the others ---- */
  const REST = [12, 96], RESTF = [20, 94];
  const zero = { lean: 0, tilt: 0, lookX: 1, lookY: 0, brow: .4, worry: 0, smile: .3, eyes: 1, near: REST, far: RESTF };
  const act = (keys) => Object.fromEntries(Object.entries(zero).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const yawn = (y) => ({ open: track(0, [[y - .1, 1, .45], [y + 1.1, 0, .4]]), rise: track(0, [[y - .1, 1, .45], [y + 1.1, 0, .5]]) });
  const [y1, y2, y3] = m.yawns.map(yawn);
  const slack = m.dim + .8;
  const tilda = act({
    eyes: [1, [[at(1, 3), 1.1, .3], [m.shut + .3, .05, .5], [at(4), .05, 0], [m.awake, 1.1, 0], [at(6, 7), 1.25, .2], [m.night2, .8, 0], [m.plea - .5, .05, .4], [m.town, .9, 0], [m.day, .7, 0], [at(13), 1.1, .2], [m.night4, 1, 0], [at(21), 1.15, .3], [m.off, 1.3, .1], [m.soft, .1, .1], [m.soft + .7, 1.2, .2], [m.late, .85, 0], [end(30) + .1, .7, .4], [m.one + .5, .5, .5], [m.asleep, .05, 1]]],
    tilt: [0, [[at(1, 3), 10, .5], [m.shut, 0, .5], [at(4), -8, .2], [at(4, 4), 8, .2], [m.awake, 0, 0], [at(6, 5), -9, .4], [at(6, 9), 8, .5], [m.night2, 4, 0], [m.day, 0, 0], [at(12, 8), 8, .4], [at(13), -8, .2], [at(13, 4), 5, .3], [at(13, 7), -4, .3], [m.night4, -4, 0], [at(15), 5, .3], [at(15, 4), -5, .3], [at(17), 7, .3], [at(17, 3), -4, .3], [at(19), -7, .3], [at(19, 5), 7, .3], [at(20, 8), -4, .4], [m.look + .6, 12, .4], [at(22), -5, .3], [at(22, 5), 5, .3], [at(24), -5, .2], [at(24, 1), 5, .2], [at(24, 2), -5, .2], [at(24, 3), 5, .2], [at(24, 4), -4, .2], [m.soft, 14, .15], [m.soft + .7, -4, .4], [m.late, 0, 0], [at(30), 9, .3], [end(30), 3, .5]]],
    lean: [0, [[at(13), 6, .2], [at(13, 5), 0, .3], [at(15), 6, .3], [end(15), 0, .4], [at(17), 6, .3], [end(17), 0, .4], [at(19), 7, .3], [end(19), 0, .4], [m.look + .6, 11, .5], [at(22) - .7, 0, .4], [at(24) - .5, 0, .3], [m.run, 14, .3], [m.off + .5, 4, .4], [m.soft, 12, .2], [m.soft + .6, 0, .4]]],
    lookX: [1, [[at(1, 3), .2, .3], [m.awake, .3, 0], [m.late, .8, 0]]], lookY: [0, [[at(1, 3), -.4, .3], [m.awake, -.2, 0], [m.night4, .2, 0], [m.look + .6, .6, .3], [at(22), .2, .2], [m.off, -.4, .2], [at(26), 0, .3], [m.late, 0, 0]]],
    brow: [.4, [[at(4), -.6, .2], [at(4, 4), .8, .2], [m.awake, 1.2, 0], [m.night2, .4, 0], [m.plea, 1, .3], [m.day, .4, 0], [at(13), -.4, .2], [m.night4, .8, 0], [at(17), 1.4, .3], [at(19), 1.2, .3], [at(20, 8), 1.7, .3], [m.look + .7, 1.8, .3], [at(22, 5), 1.2, .3], [m.off, 1.8, .15], [m.soft + .7, 1.6, .2], [m.late, .6, 0]]],
    worry: [.2, [[at(4), -.8, .2], [m.awake, .7, 0], [m.plea, .8, .3], [m.day, .4, 0], [at(13), -1, .2], [m.night4, .1, 0], [at(20, 8), .8, .4], [at(22, 5), -.2, .3], [m.soft, 0, 0]]],
    smile: [0, [[at(4), -.4, .2], [m.awake, -.7, 0], [m.plea, .3, .3], [m.day, -.3, 0], [at(13), -.3, .2], [m.night4, .4, 0], [at(20, 8), -.4, .4], [at(22, 5), 1, .3], [m.off, 1.2, .15], [m.soft + .7, 1.2, .2], [m.late, .8, 0]]],
    near: [REST, [[at(13), [48, 40], .2], [at(13, 4), REST, .3], [m.look + .5, [70, 30], .4], [at(22) - .6, REST, .4], [at(24) - .3, REST, .2], [m.off, [20, 60], .2], [m.soft + .7, REST, .4], [m.late, [30, 60], 0]]],
    far: [RESTF, [[at(13), [80, -20], .2], [at(13, 3), [60, 20], .3], [at(13, 5), [94, -34], .3], [end(13), RESTF, .4], [at(15), [80, -4], .3], [at(15, 4), [58, -60], .3], [end(15), RESTF, .4], [at(17), [84, 0], .3], [end(17), RESTF, .4], [at(19), [80, 6], .3], [at(19, 4), [70, -30], .3], [end(19), RESTF, .4], [m.look + .5, [86, 20], .4], [at(22), [40, -10], .4], [at(22, 5), [56, -56], .3], [end(22) + .3, RESTF, .4], [at(24) - .2, [60, -50], .3], [m.run, [84, 0], .3], [m.off, [50, -90], .2], [m.soft, [90, -40], .2], [m.soft + .9, RESTF, .5], [at(26), [84, -20], .3], [end(26), RESTF, .4], [m.late, RESTF, 0]]]
  });
  const tildaX = track(-900, [[m.day, 1016, 0], [m.night4, 300, 0], [m.night4 + .8, 452, 1.7], [m.look, 700, .9], [at(24) - .5, 392, 1], [m.run, 600, m.off - m.run], [m.off, 870, FLY], [m.land, 730, 0], [m.rest, -900, 0]]);
  const others = [BAKER, TEACHER].map((w, i) => act({
    eyes: [1, [[m.town, 1, 0], [m.day, .55, 0], [slack + i * .5, .04, .6]]], tilt: [i ? 4 : -4, [[at(11, 6), i ? -8 : 8, .6], [m.day, 6, 0], [slack + i * .5, 24, .8]]], lean: [0, [[slack + i * .5, 7, .8]]], lookX: [i ? -.4 : .6, [[at(11, 6), i ? .8 : -.6, .4], [m.day, .5, 0]]], lookY: [0, [[at(11, 13), .3, .4]]],
    brow: [.9, [[m.day, .4, 0], [slack, .3, .5]]], worry: [.8, [[slack, 0, .5]]], smile: [-.5, [[slack + .4, .5, .6]]], near: [REST, []], far: [RESTF, []]
  }));

  /* ---- the camera ---- */
  const mid = [640, 360, 1], TWO = [540, 520, 1.62];
  const camera = track([640, 380, 1.06], [
    [.3, [560, 400, 1.4], at(1, 7) - .2], [m.shut + .2, [600, 330, 1.3], 1.1], [m.dream, [560, 380, 1.08], 0], [m.dream + .3, [700, 430, 1.22], at(2, 6) - m.dream], [at(3) - .1, [600, 440, 1.3], .9], [at(3, 6), [616, 500, 1.9], 1.1],
    [m.bed, [620, 330, 1.32], 0], [m.no, [640, 510, 2.3], 0], [m.no + .5, [642, 508, 2.45], 1.6], [m.awake, [640, 380, 1.1], 0], [m.awake + .3, [420, 330, 1.5], end(6) - m.awake],
    [m.night2, [640, 360, 1.1], 0], [m.night2 + .5, [600, 340, 1.3], 2.4], [m.back, [610, 470, 1.6], 0], [at(8) - .12, [640, 510, 2.4], 0], [at(9) - .2, [480, 470, 1.45], .6], [at(9, 7), [-20, 450, 1.25], end(9) - at(9, 7)], [at(10) - .12, [344, 510, 2.1], 0], [at(10, 3), [410, 505, 1.95], 1.2],
    [m.town, [640, 330, 1.02], 0], [at(11, 4), [640, 270, 1.3], 2.6], [at(11, 12), mid, 1.6], [m.day, [640, 400, 1.08], 0], [m.day + .2, [470, 470, 1.4], 1], [at(12, 6), [640, 470, 1.4], .7], [at(12, 9), [790, 490, 1.45], .8], [at(13) - .15, [1010, 540, 1.95], 0], [at(13, 6), [1010, 530, 2.05], 1.5],
    [m.night4, [420, 350, 1.02], 0], [m.night4 + .4, [540, 430, 1.25], 3], [at(15) - .15, [520, 525, 1.72], .5], [at(16) - .12, [640, 512, 2.4], 0], [at(17) - .12, [490, 535, 1.9], 0], [at(18) - .12, [640, 512, 2.4], 0], [end(18) - .1, [640, 512, 2.6], .5], [at(19) - .12, TWO, 0], [at(20) - .12, [640, 510, 2.2], 0], [at(20, 7), [760, 480, 1.7], 1.2], [at(20, 11), [660, 500, 2], .7],
    [m.look, [700, 480, 1.7], .5], [at(21, 6), [800, 480, 1.7], 1.2], [at(22) - .6, [620, 520, 1.75], .6], [at(23) - .12, [570, 512, 2.2], 0], [at(23, 3), [610, 520, 1.85], .5], [at(24) - .5, [520, 440, 1.28], .8], [m.run, [700, 430, 1.25], m.off - m.run + .2], [m.off + .3, [840, 420, 1.3], .8],
    [m.land, [640, 330, 1.02], 0], [m.soft - .4, [640, 470, 1.45], .6], [at(25, 5), [640, 440, 1.02], 2], [at(26) - .12, [600, 510, 2], 0], [at(26, 5), [640, 480, 1.25], 1.2], [m.rest, [640, 420, 1.12], 0], [m.rest + .3, [760, 420, 1.2], 2.4],
    [m.dim, [640, 330, 1.02], 0], [at(28) - .4, [300, 260, 2], .9], [at(28, 3) - .4, [640, 260, 2], .7], [at(28, 6), [1010, 260, 2], .8], [m.late, [640, 420, 1.05], 0], [m.late + .3, [640, 500, 1.6], 1.6], [at(29) - .1, [790, 500, 2.1], .5], [at(30) - .1, [520, 520, 2], .6], [at(31) - .1, [740, 500, 1.8], .5], [end(31) + .2, [700, 500, 1.6], 1], [at(32, 4), [700, 480, 1.4], 1.5], [m.end + .1, [640, 360, 1], 3.6]
  ]);
  const cuts = [m.dream, m.bed, m.no, m.awake, m.night2, m.back, m.town, m.day, m.night4, m.land, m.rest, m.dim, m.late], cut = track(0, cuts.flatMap((c) => [[c - .16, 1, .15], [c + .02, 0, .28]]));
  const card = track(0, [[at(2, 5) - .3, 1, .3], [m.bed - .2, 0, .2], [m.back + .1, 1, .3], [at(9, 7), 0, .3], [at(24) - .7, 1, .3], [m.land - .2, 0, .15]]);
  const nights = [[0, "Erste Nacht"], [m.night2, "Zweite Nacht"], [m.night4, "Vierte Nacht"]], recount = at(24) - .7;
  const ticks = [0, 1, 2, 3, 4, 5, 6].map((i) => at(24, i));
  const labels = [
    { at: at(2, 3), text: "der Zaun", x: 838, y: 470, up: true, until: 1.1 }, { at: at(3, 6), text: "das siebte Schaf", x: 575, y: 450, up: true, until: 1.6 },
    { at: at(14, 9) - .1, text: "die Wiese", x: 640, y: 650, up: false, until: 1.3 }, { at: at(25, 8), text: "die Wolken", x: 640, y: 640, up: false, until: 1.4 }
  ];

  const poses = PEOPLE.map((w) => toonPuppet(svg, w, LOOKS[w])), flock = NAMES.map((name) => sheepPuppet(svg, name)), wag = dogPuppet(svg), alive = dream.alive(n, api.calm), zs = [...n.zs.children], puffs = [...n.puffs.children];
  const shade = svg.querySelector('[data-toon="Tilda"] [data-t="shadow"]');
  const lying = (key, on, x, y, a) => n[key].setAttribute("transform", on ? "translate(" + f(x) + "," + f(y) + ") rotate(" + f(a) + ")" : "");

  return function render(t) {
    const quiet = api.calm ? cuts.concat(0).filter((c) => c <= t).pop() + .01 : t, where = placeAt(t);
    const [cx, cy, z] = camera(quiet), hw = 640 / z, hh = 360 / z, x = where === "meadow" ? Math.max(hw - 700, Math.min(1280 - hw, cx)) : Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    const opened = t >= m.rest, daylight = between(t, m.day, m.night4) ? 1 : 0, out = clamp((t - m.dim - .3) / 3.2);
    const big = [0, 1, 2].map((i) => 1 - smooth((t - slack + .1 - i * .5) / .5)), breath = api.calm ? 0 : t * 1.7;
    alive(t, { place: where, minutes: t < m.dream ? 1330 + t * 2 : t < m.awake ? 1420 : t < m.night2 ? 1440 + clamp((t - m.awake) / 3.4) * 300 : 1350, moon: t > m.asleep + 1.2 ? 0 : 1, dark: opened ? 0 : 1, day: daylight, lights: t >= m.dim ? 1 - out : 1, big: t >= m.dim ? big : [1, 1, 1], pillow: [0, 1, 2].map((i) => t >= slack + i * .5 - .1 && t >= m.dim), bubble: between(t, m.bed, m.no) ? 1 : between(t, m.plea - .3, m.back) ? smooth((t - m.plea + .3) / .4) : 0, sag: between(t, m.soft, m.soft + 1.4) ? Math.sin((t - m.soft) * 9) * Math.exp(-(t - m.soft) * 3) : 0 });

    /* the sheep */
    const inBubble = between(t, m.bed, m.no) || between(t, m.plea - .2, m.back);
    NAMES.forEach((name, i) => {
      let p = null; const nod = between(t, at(24), m.off) ? ticks.reduce((s, q) => s + Math.max(0, 1 - Math.abs(t - q - .12) / .16), 0) : 0;
      if (i === SEVEN) {
        if (where === "town" || (where === "bed" && !inBubble) || (where === "clouds" ? false : opened)) { show("s6", false); return; }
        p = { dir: 1, size: .98, step: 0, stride: 0, hop: 0, lean: 0, lie: 0, y: LANE, x: sevenX(t), breath };
        const v = (sevenX(t + .04) - sevenX(t - .04)) / .08; if (Math.abs(v) > 6 && Math.abs(v) < 3000) { p.step = Math.min(1, Math.abs(v) / 150); p.stride = p.x * .05; if (v < 0) p.stride *= -1; }
        if (where === "bed") Object.assign(p, { x: 706, y: 306, size: .56, step: 0 });
        else if (where === "clouds") { if (t < m.late) { const q = clamp((t - m.land) / (m.soft - m.land)), b = t - m.soft; Object.assign(p, { x: 560, y: lerp(-120, 624, q * q), step: 0, lean: q < 1 ? -14 + q * 20 : 0, hop: b > 0 && b < .62 ? Math.sin(b / .62 * Math.PI) * 70 : b >= .62 && b < 1 ? Math.sin((b - .62) / .38 * Math.PI) * 22 : 0 }); } else Object.assign(p, { x: 858, y: 640, dir: -1, lie: 1, size: 1, step: 0 }); }
        else if (between(t, m.off, m.land)) { Object.assign(p, leap(t, m.off)); }
        else p.hop = nod * 7;
        p.back = turned.some(([a, b]) => between(t, a, b)) ? 1 : 0;
        Object.keys(seven).forEach((k) => { p[k] = seven[k](t); }); const talk = api.life(name, { eyes: seven.eyes, tilt: seven.tilt, y: () => 0 }, t); p.eyes = talk.eyes; p.tilt = talk.tilt; p.mouth = talk.mouth;
        if (p.back) { p.lookX = .9; p.tilt *= -1; }
      } else if (where === "clouds" && i < 6) { const [bx, by, bs, bd] = BEDS[i]; p = { x: bx, y: by, size: bs, dir: bd, lie: 1, eyes: .02, tilt: 6 + Math.sin(breath + i) * 1.5, smile: .6, breath: breath + i, brow: .1 }; }
      else if (where === "meadow" && i < 6) { const j = m.jumps[i]; if (between(t, m.dream, m.bed) && t < j + FLY + 2) { const q = leap(t, j); p = { ...q, size: .86, dir: 1, eyes: 1, lookX: .6, brow: .5, smile: .5, tilt: q.lean * -.4 }; if (t < j) p.x = dream.FENCE - LEAP / 2 - (j - t) * 225; } }
      else if (where === "meadow" && i > 6 && t >= m.back) {
        const k = i - 7, j = m.flock[k];
        if (opened) { if (t < j + 2.2) { const q = leap(t, j); p = { ...q, size: .9, dir: 1, eyes: 1, lookX: .8, brow: 1, smile: 1, tilt: q.lean * -.4 }; if (t < j) { p.x = Math.min(QUEUE[k] + 130, dream.FENCE - LEAP / 2) + 0; const go = smooth((t - j + .7) / .7); p.x = lerp(QUEUE[k] + 60, dream.FENCE - LEAP / 2, go); p.step = go > 0 && go < 1 ? 1 : 0; p.stride = p.x * .05; } } }
        else p = { x: QUEUE[k], y: LANE + (k % 2 ? 5 : 0), size: .9, dir: 1, eyes: k ? .62 : .8, lookX: .8, tilt: Math.sin(t * .9 + i * 2) * 3, brow: .2, smile: -.4, hop: nod * 9 + (between(t, at(9, 8 + k + (k > 3 ? 1 : 0)), at(9, 8 + k + (k > 3 ? 1 : 0)) + .3) ? Math.sin((t - at(9, 8 + k + (k > 3 ? 1 : 0))) / .3 * Math.PI) * 24 : 0), breath: breath + i };
        if (p && i === 7) { const talk = api.life(name, { eyes: () => p.eyes, tilt: () => p.tilt, y: () => 0 }, t); p.eyes = talk.eyes; p.mouth = talk.mouth; if (between(t, at(10) - .2, end(10) + .4)) { p.brow = 1.4; p.eyes = Math.min(p.eyes, .95); p.tilt = talk.tilt - 8; } }
      }
      show("s" + i, !!p); if (p) flock[i]({ mouth: [0], ...p });
    });

    /* Tilda */
    const abed = where === "bed", cloudbed = where === "clouds" && t >= m.late, tx = tildaX(t), here = abed || cloudbed || (tx > -800 && where !== "town") || daylight; show("p0", here);
    if (here) {
      const p = api.life(TILDA, { ...tilda, x: () => tx, y: () => (daylight ? 672 : 676) }, t), v = (tildaX(t + .04) - tildaX(t - .04)) / .08, walking = Math.abs(v) > 5 && Math.abs(v) < 2600 && !abed && !cloudbed;
      p.dir = 1; if (walking && v < 0) p.dir = -1; if (between(t, at(22) - .1, at(24) - .5)) p.dir = -1; if (where === "clouds") p.dir = -1;
      p.step = walking ? Math.min(1, Math.abs(v) / 170) : 0; p.stride = tx * p.dir * .04; p.hat = 0; p.scarf = 0; p.hop = 0;
      if (daylight) { p.dir = -1; const y = track(0, [[at(12, 8), 1, .4], [at(12, 9) + .5, 0, .4]])(t); p.mouth = p.mouth[0] > .02 ? p.mouth : [y * .9, 0, .6]; p.eyes *= 1 - y * .9; p.hat = 1; }
      if (between(t, m.off, m.land)) { const q = clamp((t - m.off) / FLY); p.hop = Math.sin(q * Math.PI) * 150; p.y = 660; p.step = .5; p.stride = 1.2; p.mouth = p.mouth[0] > .02 ? p.mouth : [.7, .4, 0]; }
      if (where === "clouds" && !cloudbed) { const q = clamp((t - m.land - .1) / (m.soft + .1 - m.land)), b = t - m.soft - .1; p.y = lerp(-160, 636, q * q); p.hop = b > 0 && b < .7 ? Math.sin(b / .7 * Math.PI) * 84 : b >= .7 && b < 1.1 ? Math.sin((b - .7) / .4 * Math.PI) * 26 : 0; p.step = b < .7 ? .4 : 0; p.stride = 1; p.dir = t < at(26) ? 1 : -1; }
      if (abed || cloudbed) { p.x = 0; p.y = 0; p.dir = 1; if (abed) p.far = [-24, 88]; }
      shade.style.display = abed || cloudbed ? "none" : "";
      const wide = abed ? 1.2 : cloudbed ? 1.05 : 0; lying("p0", !!wide, abed ? dream.BED[0] : 714, abed ? dream.BED[1] : 606, abed ? -88 : -84); if (wide) n.p0.setAttribute("transform", n.p0.getAttribute("transform") + " scale(" + wide / LOOKS[TILDA].size + ")");
      p.asleep = 1; poses[0](p);
    }

    /* the town */
    [BAKER, TEACHER].forEach((w, i) => {
      show("p" + (i + 1), where === "town"); if (where !== "town") return;
      const [wx] = dream.WINDOWS[i], down = smooth((t - slack - i * .5) / .8) * (t >= m.dim ? 1 : 0), y = i ? y2 : y1, p = api.life(w, { ...others[i], x: () => (daylight ? [215, 610][i] : wx - (i ? -1 : 1) * down * 22), y: () => (daylight ? 670 : 482 + down * 12) }, t);
      p.dir = daylight && !i ? 1 : i && !daylight ? -1 : 1; p.step = 0; p.stride = 0; p.hat = 0; p.hop = 0;
      if (daylight) { const o = y.open(t), r = y.rise(t); p.mouth = [o, 0, o * .7]; p.eyes *= 1 - o * .92; p.brow += o; p.tilt -= o * 14; p.far = [lerp(20, 44, r), lerp(94, -92, r)]; p.near = [lerp(12, -30, r), lerp(96, 40, r)]; }
      if (down > .5) p.y += Math.sin(breath + i) * 1.5;
      p.asleep = 1; poses[i + 1](p);
    });
    show("dogAt", where === "town"); if (where === "town") { const down = smooth((t - slack - 1) / .8) * (t >= m.dim ? 1 : 0), o = daylight ? y3.open(t) : 0, blink = Math.abs(((t * .31) % 1) - .5) < .02; wag({ x: daylight ? 830 : dream.WINDOWS[2][0] - 20, y: daylight ? 676 : 372 + down * 6, dir: 1, size: daylight ? 1.05 : 1.15, tilt: -o * 26 + (daylight ? 4 : Math.sin(t * .8) * 5 * (1 - down)) + down * 10, eyes: down > .4 || o > .3 || blink ? 0 : 1, open: o, wag: daylight ? 0 : Math.sin(t * 3) * .4 * (1 - down) }); }

    /* puffs of cloud when they land, and Zs */
    const b = t - m.soft; show("puffs", where === "clouds" && b > 0 && b < 1.1 && !api.calm); if (b > 0 && b < 1.1) { puffs.forEach((e, i) => { const a = (i / 11) * Math.PI, r = 60 + b * 190; e.setAttribute("transform", "translate(" + f((i % 2 ? 560 : 730) + Math.cos(a) * r) + "," + f(640 - Math.sin(a) * r * .55 + b * b * 60) + ") scale(" + f((1 - b / 1.1) * (.7 + (i % 3) * .3)) + ")"); }); }
    const from = where === "clouds" ? BEDS.slice(0, 5).map(([bx, by, bs, bd]) => [bx + bd * 70 * bs, by - 90 * bs]).concat(t > m.asleep + .4 ? [[790, 545], [410, 545]] : []) : where === "town" && t >= slack + .6 ? dream.WINDOWS.slice(0, t > slack + 1.6 ? 3 : t > slack + 1.1 ? 2 : 1).map(([wx]) => [wx + 46, 226]) : [];
    zs.forEach((e, i) => { const s = from.length ? from[i % from.length] : null, q = (t * .34 + i * .37) % 1; e.style.display = s && i < from.length * 2 ? "" : "none"; if (s) { e.setAttribute("transform", "translate(" + f(s[0] + q * 34 + Math.sin(q * 7 + i) * 7) + "," + f(s[1] - q * 92) + ") scale(" + f(.45 + q * .65) + ")"); e.setAttribute("opacity", f(Math.sin(q * Math.PI))); } });
    const kid = smooth((t - m.one + .15) / .3) * (1 - smooth((t - at(32, 3)) / .5)); show("kid", kid > .01); n.kid.setAttribute("opacity", f(kid)); put("kid", 800, 384, " scale(" + f(.7 + .2 * kid) + ")");

    /* laid over the picture */
    const k = card(t); show("log", k > .01); n.log.setAttribute("opacity", f(k)); put("log", 278, 78, " scale(" + f(.9 + .1 * k) + ")");
    const night = nights.filter((d) => d[0] <= t).pop()[1]; if (n.night.textContent !== night) n.night.textContent = night;
    for (let i = 0; i < 7; i++) { const on = t >= recount ? t >= ticks[i] : i < 6 && t >= at(2, 6 + i), age = t - (t >= recount ? ticks[i] : i < 6 ? at(2, 6 + i) : 0); show("tick" + i, on); if (on) n["tick" + i].setAttribute("transform", "scale(" + f(1 + .35 * Math.max(0, 1 - age / .3)) + ")"); }
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));
    const l = labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
