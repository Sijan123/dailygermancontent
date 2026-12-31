/*
 * Das Brot, das nicht singt.
 *
 * Three times somebody asks, and three times the little loaf says nothing. Everybody thinks
 * something is missing; it is the only one who listens. Its first words are at the very end.
 */

import { toon, toonPuppet, loaf, loafPuppet, dog, dogPuppet } from "../../engine/toons.js";
import { BREADSONGS, speedAt } from "../../engine/sounds.js";
import { track, lerp } from "../../engine/timeline.js";
import * as town from "../../engine/places/bakery.js";

export const gaps = { 1: 2.7, 2: 3.9, 3: 1.6, 4: .7, 5: 1, 6: 3, 7: 1.4, 8: 1, 9: 1.3, 10: .7, 11: 1.6, 12: 1.4, 13: .9, 14: 1.6, 15: 3.4, 16: .9, 17: .4, 18: .6, 19: 2.2, 20: 1, 21: 3, 22: 1.2, 23: .9, 24: 1.2, 25: 4.9, 26: 10.2, 27: .8, 28: .8, 29: 1.8, 30: .9, 31: 1, 32: 1.9 };
export const tail = 6;
export const extras = [];
export const words = [
  ["der Bäcker, die Bäckerei", "baker, bakery"], ["das Brot, das Brötchen", "bread or loaf, roll"], ["der Ofen", "oven"], ["das Schaufenster", "shop window"], ["laut, leise, still", "loud, soft, quiet"], ["zuhören (es hört zu)", "to listen (it listens)"],
  ["Es klingt furchtbar!", "It sounds terrible!"], ["Das kleine Brot, bitte!", "The little loaf, please!"], ["Und dann? Erzähl weiter!", "And then? Go on!"]
];

const base = { hip: -76, blush: "#dd7f63" };
const LOOKS = {
  Anton: { ...base, size: 1.2, skin: "#eab68e", hair: "#8a5a34", style: "short", moustache: "#8a5a34", coat: "#fffaf0", dark: "#b9ab94", lit: "#ffffff", trim: "#e8dcc4", trousers: "#5a6a8a", boots: "#6d4526", hand: "#eab68e", scarf: "#d9503f", hat: "#fff", hatDark: "#ccc" },
  Nele: { ...base, size: .7, skin: "#8f5f42", blush: "#b5573a", hair: "#2a1a1c", style: "tails", fringe: false, coat: "#3f9f8f", dark: "#1f635a", lit: "#8fd8ca", trim: "#ffd24d", trousers: "#6a4a80", boots: "#d9503f", hand: "#8f5f42", scarf: "#ffd24d", hat: "#ffd24d", hatDark: "#c08a1c" },
  Pohl: { ...base, size: .92, skin: "#f0c3a0", hair: "#b9b3b8", style: "bun", glasses: true, fringe: false, coat: "#8f5fae", dark: "#54306b", lit: "#c79ae0", trim: "#f0c86a", trousers: "#4a3a5c", boots: "#3a2622", hand: "#f0c3a0", scarf: "#f0c86a", hat: "#8f5fae", hatDark: "#54306b" },
  Gast1: { ...base, size: .94, skin: "#a86c48", hair: "#1f1a22", style: "short", coat: "#d98a3a", dark: "#8f5218", lit: "#f8c27a", trim: "#8f5218", trousers: "#3a4a6a", boots: "#3a2622", hand: "#a86c48", scarf: "#fff0c4", hat: "#444", hatDark: "#222" },
  Gast2: { ...base, size: .9, skin: "#f0c3a0", hair: "#c9622f", style: "long", fringe: false, coat: "#4f7fc0", dark: "#28497d", lit: "#9cc2ee", trim: "#fff0c4", trousers: "#5a3a4c", boots: "#7a3a22", hand: "#f0c3a0", scarf: "#fff0c4", hat: "#444", hatDark: "#222" },
  Gast3: { ...base, size: .96, skin: "#e2ad84", hair: "#e2dccf", style: "short", moustache: "#e2dccf", coat: "#5a8f5a", dark: "#2f5a34", lit: "#a4d09a", trim: "#2f5a34", trousers: "#5a4a3a", boots: "#3a2622", hand: "#e2ad84", scarf: "#f0c86a", hat: "#444", hatDark: "#222" }
};
const CAP = '<g transform="translate(-2,-48) rotate(-7)"><path d="M-46,-6C-84,-20 -74,-74 -34,-66C-24,-100 30,-102 40,-68C78,-74 84,-22 48,-6Z" fill="#fffdf8" stroke="#b9ab94" stroke-width="3" stroke-linejoin="round"/><path d="M-20,-16C-26,-34 -28,-44 -32,-52M8,-14C8,-34 8,-50 6,-64M32,-16C36,-32 38,-44 42,-54" fill="none" stroke="#d8ccb4" stroke-width="3" stroke-linecap="round"/><path d="M-50,-14Q0,-24 52,-14L50,12Q0,2 -50,12Z" fill="#fffdf8" stroke="#b9ab94" stroke-width="3"/></g>';
/* A baker's peel: the middle of its blade at 0,0, the handle to the right. */
const PEEL = '<path d="M60,2L330,30" stroke="#6d4526" stroke-width="13" stroke-linecap="round"/><path d="M60,0L330,28" stroke="#c98a4c" stroke-width="8" stroke-linecap="round"/><path d="M-74,-4Q-80,6 -66,10H50Q70,8 78,3Q66,-6 50,-6H-66Z" fill="#dca765" stroke="#6d4526" stroke-width="3"/>';
/* The dog's prize: a roll with a sausage in it, the middle at 0,0. */
const SNACK = '<path d="M-34,-3Q-30,-20 0,-20T34,-3Z" fill="#e8b060" stroke="#7d431c" stroke-width="2.500"/><path d="M-42,1Q-44,-7 -34,-7H36Q46,-6 43,2Q40,8 32,7H-34Q-42,7 -42,1Z" fill="#c4503a" stroke="#6b2418" stroke-width="2.500"/><path d="M-32,5H32Q30,17 0,17T-32,5Z" fill="#e8b060" stroke="#7d431c" stroke-width="2.500"/>';
const MUG = '<ellipse cx="4" cy="2" rx="34" ry="6" fill="#1d0f08" opacity=".3"/><path d="M24,-40Q48,-42 44,-22T22,-10" fill="none" stroke="#3f8f86" stroke-width="8"/><path d="M-26,-50H26L22,0H-22Z" fill="#5fb8a8" stroke="#245a54" stroke-width="3"/><ellipse cy="-50" rx="26" ry="5" fill="#6d4526" stroke="#245a54" stroke-width="3"/>';
const BUBBLE = '<path d="M-118,-84C-150,-96 -146,-140 -110,-140C-96,-176 -36,-180 -14,-158C14,-186 74,-178 84,-146C124,-148 138,-104 108,-86C122,-52 78,-28 46,-44C20,-20 -34,-22 -52,-42C-88,-28 -128,-50 -118,-84Z" fill="#fffdf8" stroke="#b9a684" stroke-width="4"/><circle cx="-92" cy="-14" r="13" fill="#fffdf8" stroke="#b9a684" stroke-width="4"/><circle cx="-116" cy="14" r="8" fill="#fffdf8" stroke="#b9a684" stroke-width="4"/>';
const TONES = ["#ffe08a", "#8fe0d0", "#ff9f8f", "#c9b0ff"];
const ROLLS = ["R1", "R2", "R3", "R4"], BREADS = ["Laib", ...ROLLS, "Klein"], GUESTS = ["Gast1", "Gast2", "Gast3"];

const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
export function draw() {
  const who = (w) => g("is" + w, toon(w, LOOKS[w]).replace('<g data-t="hat">', (w === "Anton" ? CAP : "") + '<g data-t="hat">'));
  return '<defs>' + town.PAINT + '</defs><g data-s="world">' + town.BACK + town.EVENING + GUESTS.map(who).join("") + who("Pohl") + who("Anton") + town.FRONT + g("tray", '<g transform="scale(.84,1)">' + town.TRAY + '</g>') + g("peel", PEEL) + g("mug", MUG) + '<clipPath id="ctPane"><rect data-s="pane" x="607" y="188" width="93" height="94"/></clipPath><g data-s="kennel" clip-path="url(#ctPane)">' + g("isDog", dog()) + "</g>" + g("snack", SNACK) +
    g("isLaib", loaf("Laib", "big")) + ROLLS.map((r) => g("is" + r, loaf(r, "roll"))).join("") + who("Nele") + g("isKlein", loaf("Klein", "small")) + town.TOP + g("notes", Array.from({ length: 18 }, (_, i) => town.note(0, 0, 1, TONES[i % 4])).join("")) +
    g("bubble", BUBBLE + '<g transform="translate(-34,-46) scale(.62)">' + dog().replace('<path data-t="tail"', '<path transform="translate(-40,-12)"').replace('<g data-t="head">', '<g transform="translate(18,-104)">').replace('<path data-t="lid"', '<path display="none"').replace(/data-(toon|t)="[^"]*"/g, "") + '</g><g transform="translate(30,-100) rotate(5) scale(.66)">' + SNACK + '</g>') + g("label", "") + '</g>' + town.EDGE + '<rect data-s="cut" width="1280" height="720" fill="#fff6e2"/>';
}

/* The moments both the picture and the sound need. */
function marks(T) {
  const at = T.at, end = T.end, line = (n) => at(n);
  const m = { hello: end(1) + .25, low: at(2, 5) - .1, high: at(2, 11) - .1, morning: at(3) - .75, peel: at(6, 7) - .1, oven: at(7) - .8, back: at(9) - .55, sings: line(10), bark: at(11, 1), street: at(12) - .7, evening: at(14) - .85, hall: at(15) - 3, row1: at(18, 3) - .1, row2: end(18) + .1, ears: end(18) + .5, front: at(21) - 2.7, carry: at(21, 1), put: at(21, 6) + .2, hush: at(21, 8), nod: at(23, 7), ask: end(24) + .1, song: end(25) + .35, monday: at(26) - .75, night: at(29) - .95, first: at(32) };
  m.songs = [["breadhello", m.hello], ["breadlow", m.low], ["breadhigh", m.high], ["breadrow", m.row1], ["breadrow", m.row2], ["breadask", m.ask], ["breadsong", m.song]];
  return m;
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T);
  return {
    beds: [["fire", 0, m.street, .1], ["birds", m.street, m.evening, .14], ["night", m.evening, m.hall, .16], ["foyer", m.hall, m.row1, .2], ["foyer", m.monday, m.night, .14], ["birds", m.monday, m.night, .12], ["fire", m.night, T.duration, .16], ["clock", at(30), T.duration, .05]],
    cues: [["breadhello", m.hello, .5], ["breadlow", m.low, .32], ["breadhigh", m.high, .22], ["fluff", at(3, 6), .2], ["slide", m.peel, .25], ["fluff", m.peel + 1.2, .2], ["trumpet", m.sings - .75, .05], ["clink", at(10, 2), .3], ["clink", at(10, 2) + .35, .25], ["bark", m.bark + .1, .4], ["bark", m.bark + .55, .35], ["bark", at(11, 3) + .35, .2],
      ["fluff", at(12, 3), .3], ["bell", at(13) - .7, .2], ["paper", end(13) + .1, .25], ["bell", at(15) - .5, .22], ["breadrow", m.row1, .16], ["breadrow", m.row2, .36], ["grass", m.carry + .3, .15], ["grass", m.carry + .9, .15], ["fluff", m.put, .25], ["dot", m.nod, .25], ["dot", m.nod + .45, .25],
      ["breadask", m.ask, .5], ["breadsong", m.song, .6], ["bell", at(26, 3), .22], ["crunch", at(26, 9), .2], ["bark", at(30, 4), .1], ["crunch", at(30, 6), .15], ["musicbox", end(32) + .6, .22]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x));
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, x, y, more) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (more || ""));
  const places = [[0, "shop"], [m.oven, "oven"], [m.back, "shop"], [m.street, "street"], [m.hall, "hall"], [m.monday, "street"], [m.night, "shop"]], where = (t) => places.filter((p) => p[0] <= t).pop()[1];
  const night = (t) => (between(t, m.evening, m.hall) ? .95 : t >= m.night ? .8 : 0);

  /* ---- who sings when ---- */
  const notes = m.songs.map(([key, from]) => BREADSONGS[key].map(([a, hz, len, w]) => [from + a / speedAt(from), len / speedAt(from), w, hz])), all = notes.flat();
  /** The mouth of the big loaf (0) or a roll (1, number i) while it sings; the rolls take turns at being the loudest. */
  const sung = (t, w, i = 0) => { const q = all.find((x) => x[2] === w && t >= x[0] && t < x[0] + x[1] + .12); if (!q) return null; const p = Math.sin(clamp((t - q[0]) / (q[1] + .12)) * Math.PI); return w ? [.35 + .45 * p * (.7 + .3 * Math.sin(i * 2 + q[3])), .5, 0] : [.3 + .5 * p, 0, .8]; };
  const spoken = (t, w) => T.segments.find((s) => s.who === w && t >= s.start - .1 && t < s.end + .1);

  /* ---- people ---- */
  const N0 = [12, 96], F0 = [20, 94], zero = { x: 0, y: 730, lean: 0, tilt: 0, lookX: 1, lookY: 0, brow: .4, worry: 0, smile: .5, eyes: 1, near: N0, far: F0 };
  const act = (keys) => Object.fromEntries(Object.entries(zero).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const anton = act({
    x: [430, [[at(6) - 1, 566, 0], [at(6, 5), 500, 1.4], [m.oven, 900, 0], [m.oven + .3, 640, .7], [m.back, 430, 0], [m.street, town.DOOR[0], 0], [m.hall, 236, 0], [m.front, 1010, 0], [m.monday, town.DOOR[0], 0], [m.night, 470, 0]]],
    y: [730, [[m.oven, 770, 0], [m.back, 730, 0], [m.street, town.DOOR[1], 0], [m.hall, 596, 0], [m.monday, town.DOOR[1], 0], [m.night, 772, 0]]],
    lean: [0, [[at(3, 9), 4, .4], [at(4), 9, .4], [at(5), 6, .5], [at(6) - 1, 0, 0], [m.peel, 7, .6], [m.oven, 0, 0], [m.back, 3, 0], [m.sings - .7, -7, .4], [at(10, 1), 3, .3], [at(10, 3), 6, .3], [at(11), 4, .4], [m.street, 0, 0], [m.night, 5, 0], [at(30, 3), 9, .3], [at(31), 6, .5], [m.first + .2, -5, .2], [end(32), 8, .6]]],
    tilt: [0, [[at(1, 2), 5, .4], [m.hello, -6, .4], [m.low, 5, .4], [m.high, -7, .3], [m.morning, 2, 0], [at(3, 9), 10, .4], [at(4), 6, .3], [at(4, 3), 13, .4], [at(5, 2), 5, .5], [at(5, 4), 12, .4], [at(6), -8, .4], [at(6, 5), 6, .4], [m.oven, 0, 0], [m.oven + .6, 9, .4], [at(7, 1), 14, .3], [at(8), 6, .4], [at(8, 4), 12, .4], [m.back, -6, 0], [at(9, 6), 8, .3], [m.sings - .7, -14, .4], [at(10, 2), -9, .3], [at(10, 3), 8, .3], [m.bark, -6, .3], [at(11, 5), 12, .4], [m.street, 6, 0], [at(12, 6), -5, .4], [at(13, 3), 10, .3], [m.hall, -5, 0], [at(16), 6, .3], [at(17), -6, .3], [m.row1, 9, .3], [m.ears, 14, .3], [at(20), -4, .3], [m.front, 3, 0], [m.hush, 8, .4], [at(23, 6), 13, .3], [m.ask, -6, .6], [m.song, 5, .6], [m.song + 2, -6, 1.2], [m.song + 4, 6, 1.2], [m.song + 6.6, -8, 1], [m.monday, 0, 0], [at(27, 3), -7, .2], [at(28), 6, .3], [at(28, 3), 12, .4], [m.night, 9, 0], [at(29, 6), 4, .4], [at(30), -4, .3], [at(30, 3), 9, .3], [at(30, 6), -6, .3], [at(31), 8, .5], [at(31, 6), 12, .6], [m.first + .1, -10, .2], [end(32), 4, .5], [end(32) + 1.4, 10, .5]]],
    lookY: [0, [[at(3, 5), .7, .3], [at(6), 0, .3], [at(6, 5), .4, .3], [m.oven, .8, 0], [m.back, .5, 0], [m.sings - .7, -.8, .3], [at(10, 3), .5, .3], [m.bark, 0, .2], [at(11, 5), .7, .3], [m.street, .5, 0], [m.hall, 0, 0], [at(20), 0, .3], [m.front, .2, 0], [m.monday, 0, 0], [at(28, 3), .9, .3], [m.night, .7, 0], [at(30), .2, .3], [at(31), .7, .3]]],
    brow: [.5, [[m.hello, 1, .3], [at(3, 5), 1.4, .3], [at(4), 1, .3], [at(6), 1.3, .3], [m.oven, 1.4, 0], [m.back, .9, 0], [m.sings - .7, 1.8, .3], [at(11), 1.2, .3], [m.street, .8, 0], [at(13, 3), 1.6, .2], [m.hall, .8, 0], [m.row1, 1.9, .3], [at(20), 1.6, .3], [m.front, 1.2, 0], [m.ask, 1.6, .5], [m.monday, .6, 0], [at(27), 1.8, .2], [at(28), .8, .3], [m.night, .5, 0], [at(30), 1.6, .3], [at(31), .9, .4], [m.first + .1, 2.2, .15], [end(32), 1.2, .5]]],
    worry: [0, [[at(3, 8), .7, .3], [at(6), .2, .4], [at(8), .7, .4], [m.back, 0, 0], [at(11, 4), .7, .3], [m.street, 0, 0], [at(13, 3), .8, .3], [m.hall, 0, 0], [m.row1, 1, .3], [at(20, 6), .2, .4], [m.front, .3, 0], [m.hush, 0, .4], [at(28), .2, .3], [at(28, 3), 0, .3], [at(30), .4, .3], [at(31), 0, .4]]],
    smile: [.8, [[m.hello, 1.2, .3], [at(3, 8), 0, .3], [at(4), .4, .3], [at(5, 3), 0, .4], [at(6, 5), .6, .3], [m.oven, .9, 0], [at(8, 3), 0, .4], [m.back, .7, 0], [at(10), 1, .2], [at(11, 4), .1, .4], [m.street, .8, 0], [at(13, 3), -.2, .3], [m.hall, 1.1, 0], [m.row1, -.8, .3], [at(20, 5), .3, .4], [m.front, .4, 0], [m.ask, .9, .6], [m.song, 1.2, .5], [m.monday, .9, 0], [at(28), .6, .3], [at(28, 3), 1.2, .3], [m.night, 1, 0], [at(30), .3, .3], [at(31), .7, .4], [m.first + .1, .1, .15], [end(32), 1.4, .4]]],
    eyes: [1, [[at(6), .9, .2], [m.sings, .15, .2], [at(10, 3), 1, .3], [m.hall, 1, 0], [m.song, .1, .6], [m.monday, 1, 0], [at(27), 1.2, .2], [at(28), 1, .3], [m.first + .1, 1.35, .15], [end(32), 1, .4]]],
    near: [N0, [[at(3, 8), [50, 24], .4], [at(4), [44, 40], .4], [at(5, 2), N0, .5], [at(6) - 1, [70, 34], 0], [m.oven, N0, 0], [m.back, N0, 0], [m.sings - .7, [-50, 50], .4], [at(10, 1), [-60, 10], .3], [at(10, 3), N0, .4], [m.hall, N0, 0], [m.row1, [-30, 60], .3], [m.front, N0, 0], [m.monday, [70, 46], 0], [m.night, [86, 40], 0]]],
    far: [F0, [[m.hello, [80, -10], .4], [m.low, [70, 34], .4], [m.high, [80, -34], .4], [m.morning, F0, 0], [at(4, 3), [84, 26], .3], [end(4), F0, .5], [at(6) - 1, [92, 24], 0], [m.oven, F0, 0], [m.back, F0, 0], [at(9, 6), [70, 10], .4], [m.sings - .7, [40, 60], .4], [at(10), [88, -36], .3], [at(10, 1), [88, -10], .2], [at(10, 2), [88, -44], .25], [at(10, 3), [70, 20], .4], [at(11), F0, .5], [at(12, 2), [90, 10], .4], [at(12, 6), F0, .6], [m.hall, [86, -20], 0], [at(15, 10), F0, .5], [m.row1, [70, -30], .3], [at(20), F0, .5], [m.hush, [60, 30], .5], [m.ask, [70, -8], .6], [m.song, [70, 20], .6], [m.song + 1.7, [80, -20], .8], [m.song + 3.4, [70, 20], .8], [m.song + 5, [80, -20], .8], [m.song + 6.7, [84, -40], .8], [m.monday, [66, 40], 0], [m.night, [92, 40], 0], [at(30), [80, 0], .3], [at(30, 3), [70, 24], .3], [at(30, 5), [90, -6], .3], [at(31), [92, 40], .5], [m.first + .1, [70, -30], .2], [end(32), [92, 36], .6]]]
  });
  const nele = act({
    x: [-90, [[m.evening, -90, 0], [m.evening + .5, 222, 2.4], [m.hall, 960, 0], [m.front, 990, 0], [m.carry, 372, 1.5], [m.put + .5, 176, .9], [m.monday, 700, 0]]], y: [690, [[m.hall, 600, 0], [m.front, 640, 0], [m.put + .5, 604, .5], [m.monday, 690, 0]]],
    lean: [0, [[at(14, 8), 5, .4], [m.hall, 0, 0], [m.put - .2, 8, .4], [m.put + .5, 0, .5]]], tilt: [0, [[at(14, 7), 8, .4], [end(14), -4, .4], [m.hall, 0, 0], [at(19, 7), 12, .3], [at(20), -7, .2], [at(20, 3), 5, .3], [at(20, 8), 11, .4], [m.front, 8, 0], [m.hush, -6, .4], [m.nod, 8, .3], [m.ask, -6, .5], [m.song, 6, .7], [m.song + 2, -6, 1], [m.song + 4, 6, 1], [m.song + 6.6, -7, 1]]],
    lookY: [0, [[at(14, 7), -.3, .3], [m.hall, -.2, 0], [at(19, 7), .2, .3], [at(20), -.4, .2], [m.front, .4, 0], [m.hush, -.4, .4]]], brow: [.6, [[at(19, 7), 1.6, .3], [m.front, 1, 0], [m.ask, 1.6, .5]]], worry: [0, [[at(14, 7), .6, .3], [m.hall, .3, 0], [m.row1, 1, .3], [at(20), 0, .3]]], smile: [.6, [[at(14, 7), .1, .3], [end(14), .9, .3], [m.hall, .5, 0], [m.row1, -.4, .3], [at(20), .8, .2], [m.front, .9, 0], [m.ask, 1.2, .4]]],
    near: [N0, [[m.row1, [-20, 40], .3], [at(20, 1), [-96, 4], .3], [end(20) + .3, N0, .4], [m.front, [74, 28], 0], [m.put + .45, N0, .5]]], far: [F0, [[end(14) - .2, [70, -64], .3], [m.hall, F0, 0], [at(20), [60, -50], .3], [at(20, 3), F0, .4], [m.front, [82, 30], 0], [m.put + .45, F0, .5], [m.song + 6.6, [60, -50], .6]]]
  });
  const pohl = act({
    x: [-90, [[m.street + .4, 186, 2.4], [m.monday, 206, 0]]], y: [684, []], lean: [0, [[at(13), 5, .3], [at(13, 3), 0, .3], [at(27), 7, .3]]], tilt: [0, [[at(13), 8, .3], [at(13, 3), -8, .3], [at(13, 5), 4, .3], [m.monday, 0, 0], [at(27), -5, .2], [at(27, 3), 7, .3], [at(28), -8, .4]]],
    brow: [.4, [[at(13), 1.3, .3], [at(13, 3), 1.8, .2], [at(13, 5), .4, .3], [at(27), 1.7, .2]]], smile: [.4, [[at(13, 3), -.4, .2], [m.monday, .9, 0], [at(28, 2), 0, .4]]], lookY: [0, [[at(13), -.2, .3]]], worry: [0, [[at(28, 2), .8, .4]]],
    far: [F0, [[at(13), [88, -10], .3], [at(13, 3), [60, 20], .3], [at(13, 5), [88, 0], .3], [m.monday, F0, 0], [at(27), [84, -30], .25], [end(27), [70, 10], .4]]]
  });

  /* ---- bread: where it stands, and what it feels ---- */
  const spots = {      // big, four rolls, little one: [x, y, size]
    shop: [[700, 572, 1], [852, 578, .92], [944, 578, .92], [1036, 578, .92], [0, 0, 0], [1146, 582, .9]], street: [[590, town.SILL, .66], [476, town.SILL + 4, .62], [512, town.SILL + 12, .62], [690, town.SILL + 6, .62], [728, town.SILL + 12, .62], [388, town.SILL + 6, .66]],
    hall: [[640, town.STAND[0] + 4, .92], [440, town.STAND[1] + 12, .9], [566, town.STAND[1] + 16, .9], [714, town.STAND[1] + 16, .9], [840, town.STAND[1] + 12, .9], [town.STOOL[0], town.STOOL[1] + 2, .8]]
  };
  const small = {
    eyes: track(1, [[at(6), 1.1, .3], [m.sings, .6, .2], [at(10, 3), 1, .3], [m.evening, .85, 0], [m.hall, 1, 0], [at(19), .1, .8], [m.front, 1, 0], [at(22), 1.15, .3], [m.ask, .1, 1], [m.monday, 1, 0], [m.night, 1, 0], [m.first - .6, 1.25, .3]]),
    tilt: track(0, [[at(4, 1), 5, .4], [at(5, 3), -5, .5], [m.peel, 5, .4], [m.oven, 0, 0], [at(7, 3), 7, .4], [at(8), -5, .5], [m.back, 0, 0], [m.sings, -8, .3], [at(11, 4), 4, .5], [m.street, 0, 0], [at(13), -6, .3], [at(14, 7), 4, .6], [m.hall, 0, 0], [m.row1, 4, .8], [at(19, 7), -4, .8], [m.front, 0, 0], [m.ask, 5, .8], [m.ask + 2.4, -5, .8], [m.song, 5, .8], [m.song + 1.7, -5, .9], [m.song + 3.4, 5, .9], [m.song + 5, -5, .9], [m.song + 6.7, 4, .9], [m.monday, 0, 0], [at(28, 3), -7, .4], [m.night, -5, 0], [at(30), 5, .5], [at(31), -4, .6], [at(31, 6), 5, .8], [m.first, -7, .3], [at(32, 2), 5, .3]]),
    lookX: track(-.9, [[m.peel, .3, .3], [m.oven, 0, 0], [m.back, -.9, 0], [m.bark, -1, .2], [m.street, 0, 0], [at(13), -1, .3], [end(13), .6, .4], [m.evening, .2, 0], [at(14, 7), -1, .4], [m.hall, -1, 0], [m.front, .4, 0], [m.put, 1, .4], [m.monday, -.8, 0], [at(28, 3), 1, .3], [m.night, -1, 0]]),
    lookY: track(-.4, [[m.oven, -.6, 0], [m.back, -.5, 0], [m.street, .1, 0], [at(13), -.6, .3], [at(14), .5, .6], [at(14, 7), .3, .4], [m.hall, 0, 0], [m.front, -.6, 0], [m.monday, 0, 0], [at(28, 3), -.9, .3], [m.night, -.7, 0]]),
    brow: track(.5, [[at(4), 1.2, .3], [at(5), .4, .4], [m.oven, 1.3, 0], [at(8), .5, .4], [m.back, .8, 0], [m.sings, 1.8, .2], [at(11, 4), .6, .4], [at(13), 1.4, .3], [at(14, 5), .4, .5], [m.front, 1.2, 0], [m.ask, 1.2, .5], [m.night, .9, 0], [m.first, 1.8, .2]]), worry: track(.2, [[at(7), .3, .3], [at(13, 3), .9, .4], [m.hall, .1, 0], [m.front, 0, 0]]),
    smile: track(.25, [[at(13, 3), -.4, .4], [at(14, 12), .1, .5], [m.hall, .3, 0], [at(19), .6, .5], [m.front, .5, 0], [m.ask, .9, .5], [m.night, .7, 0], [m.first, 1.1, .2]])
  };
  const nodding = (t) => { const p = (t - m.nod) / .45; return p > 0 && p < 2 ? Math.sin((p % 1) * Math.PI) * 11 : 0; };
  const ears = track(0, [[m.ears, 1, .6], [end(19) + .3, 1, 0], [m.front, 0, 0]]);

  /* ---- the camera ---- */
  const camera = track([700, 380, 1.03], [
    [.4, [640, 400, 1.08], 2], [at(1, 3), [560, 420, 1.3], 2.4], [m.hello, [780, 480, 1.5], .8], [m.low, [700, 500, 2], .7], [m.high, [956, 520, 2.1], .7], [m.morning, [760, 420, 1.15], 0], [at(3, 4), [1090, 510, 2.1], 1.4], [at(4) - .1, [480, 420, 1.7], 0], [at(4, 3), [760, 460, 1.35], 1], [at(5) - .1, [1090, 520, 2.4], 0], [at(5) + .3, [1110, 530, 2.8], 2],
    [at(6) - .9, [600, 380, 1.35], 0], [at(6, 4), [440, 420, 1.55], 1.4], [m.oven, [640, 380, 1], 0], [m.oven + .3, [640, 420, 1.25], 2.4], [at(8), [640, 440, 1.42], 1.2],
    [m.back, [560, 390, 1.35], 0], [at(9, 5), [800, 440, 1.3], 1.4], [m.sings - .12, [500, 390, 1.55], 0], [at(10, 3), [760, 430, 1.2], .5], [at(11) - .1, [620, 260, 1.9], 0], [at(11, 4), [1080, 520, 2.3], 1.2],
    [m.street, [640, 360, 1.02], 0], [at(12, 3), [560, 430, 1.4], 1.6], [at(13) - .3, [330, 460, 1.75], .5], [at(13, 3), [340, 460, 1.9], .8], [m.evening, [560, 400, 1.2], 0], [at(14, 6), [400, 470, 1.8], 2.4],
    [m.hall, [640, 360, 1], 0], [at(15) - .3, [640, 380, 1.15], 3], [at(16) - .12, [640, 330, 1.9], 0], [at(17) - .12, [640, 480, 1.8], 0], [m.row1, [640, 400, 1.3], .6], [m.row2, [640, 440, 1.12], .4], [at(19, 6), [1040, 470, 1.8], 1], [at(20) - .1, [1010, 450, 1.75], 0], [at(20, 8), [1080, 490, 2.1], .8],
    [m.front, [700, 400, 1.15], 0], [m.carry, [560, 410, 1.2], 1.6], [m.put, [440, 430, 1.45], .8], [at(22) - .12, [600, 370, 1.7], 0], [at(23) - .12, [330, 470, 2.3], 0], [at(24) - .2, [560, 410, 1.5], .8], [m.ask, [640, 370, 1.6], .6], [m.ask + 2.1, [640, 480, 1.7], .8], [at(25) - .2, [560, 400, 1.35], 1.2], [m.song, [640, 380, 1.2], 1], [m.song + 2, [400, 440, 1.8], 1.8], [m.song + 4.6, [680, 400, 1.35], 1.8], [m.song + 6.8, [640, 360, 1], 1.8],
    [m.monday, [640, 380, 1.04], 0], [at(26, 7), [660, 420, 1.2], 2], [at(27) - .12, [300, 440, 1.8], 0], [at(28) - .12, [880, 430, 1.85], 0], [m.night, [640, 380, 1.08], 0], [m.night + .5, [600, 430, 1.4], 2.6], [at(30) - .1, [570, 420, 1.5], .5], [at(31), [640, 470, 1.6], .8], [at(31, 5), [700, 520, 2.1], 1.8], [m.first + .1, [650, 480, 1.95], .4], [end(32) + .3, [600, 450, 1.7], 1], [end(32) + 2, [600, 390, 1.12], 3.2]
  ]);
  const cuts = [m.morning, m.back, m.street, m.evening, m.hall, m.front, m.monday, m.night], cut = track(0, cuts.concat(m.oven).flatMap((c) => [[c - .15, 1, .14], [c + .02, 0, .26]]));
  const bubble = track(0, [[at(30, 3) - .1, 1, .3], [end(30) + .5, 0, .3]]);
  const labels = [
    { at: at(1, 9) - .1, text: "der Ofen", x: 248, y: 262, up: true, until: 1.3 }, { at: at(3, 9), text: "das Blech", x: 960, y: 592, up: false, until: 1.3 }, { at: at(12, 4), text: "das Schaufenster", x: 540, y: 574, up: false, until: 1.4 }, { at: at(15, 5), text: "das Rathaus", x: 640, y: 214, up: true, until: 1.3 }
  ];

  const poseA = toonPuppet(svg, "Anton", LOOKS.Anton), poseN = toonPuppet(svg, "Nele", LOOKS.Nele), poseP = toonPuppet(svg, "Pohl", LOOKS.Pohl), poseG = GUESTS.map((k) => toonPuppet(svg, k, LOOKS[k])), poseD = dogPuppet(svg), pose = BREADS.map((b) => loafPuppet(svg, b)), alive = town.alive(n, api.calm);
  const sizes = { Anton: 1.2 }, flying = [...n.notes.children];
  const walk = (p, tr, t) => { const sp = (tr.x(t + .04) - tr.x(t - .04)) / .08; p.step = Math.abs(sp) > 5 && Math.abs(sp) < 3000 ? Math.min(1, Math.abs(sp) / 170) : 0; p.stride = tr.x(t) * .05; p.hop = 0; p.hat = 0; p.scarf = 0; return p; };
  /** Anton is smaller where the whole house is in the picture. */
  const resize = (key, k) => { const e = n["is" + key], q = e.firstElementChild, a = q.getAttribute("transform"); q.setAttribute("transform", a.replace(/scale\(([-\d.]+),([-\d.]+)\)/, (_, x, y) => "scale(" + (x * k).toFixed(3) + "," + (y * k).toFixed(3) + ")")); };

  return function render(t) {
    const quiet = api.calm ? cuts.concat(0).filter((c) => c <= t).pop() + .01 : t, place = where(t), dark = night(t);
    const [cx, cy, z] = camera(quiet), hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    const shop = place === "shop", street = place === "street", hall = place === "hall", oven = place === "oven", monday = street && t >= m.monday, late = shop && t >= m.night;
    alive(t, { place, night: dark, door: street && !between(t, m.evening, m.hall) ? 1 : 0, ears: ears(t), table: t >= m.front ? 1 : 0, stool: 1 });

    /* Anton */
    const as = !(street && dark); show("isAnton", as); let hands = null;
    if (as) {
      const p = walk(api.life("Anton", anton, t), anton, t), k = street ? .7 : hall ? .72 : oven ? 1.32 : 1;
      p.asleep = 1; p.dir = (shop && between(t, at(6) - 1, m.oven)) || street || (oven) || (hall && t >= m.front) ? -1 : 1; if (street && t < at(12, 6)) p.dir = -1;
      hands = poseA(p); resize("Anton", k); const fix = ([hx, hy]) => [p.x + (hx - p.x) * k, p.y + (hy - p.y) * k]; hands = { near: fix(hands.near), far: fix(hands.far) };
    }

    /* Nele, Frau Pohl, the queue, the dog */
    const ns = (street && dark > 0) || hall; show("isNele", ns); let held = null;
    if (ns) { const p = walk(api.life("Nele", nele, t), nele, t); p.dir = hall ? (t >= m.front && t >= m.put + 1.35 ? 1 : -1) : 1; if (between(t, m.front, m.put + 1.35)) p.dir = -1; if (between(t, at(19, 6), at(20) - .1)) p.dir = 1; held = poseN(p); }
    const ps = street && !dark; show("isPohl", ps); if (ps) { const p = walk(api.life("Frau Pohl", pohl, t), pohl, t); p.dir = 1; poseP(p); }
    GUESTS.forEach((k, i) => { show("is" + k, monday); if (!monday) return; const s = [[70, 676, 1], [1092, 690, -1], [1196, 676, -1]][i], b = Math.sin(t * 2.1 + i * 2); poseG[i]({ ...N(t, i), x: s[0], y: s[1], dir: s[2], tilt: b * 4, near: N0, far: between(t, at(26, 7), at(27)) || i === 1 ? [70, -30 + b * 12] : F0, smile: t > at(28, 2) ? .1 : .9, hop: Math.max(0, Math.sin(t * 5 + i * 2)) * (t < at(27) ? 9 : 0) }); });
    const barks = shop && between(t, m.bark - .5, at(11, 6)); show("isDog", monday || barks); show("snack", monday); n.kennel.setAttribute("clip-path", barks ? "url(#ctPane)" : "none"); if (barks) { const up = clamp((t - m.bark + .5) / .35) * clamp((at(11, 6) - t) / .3); poseD({ x: 632, y: 420 - up * 78, dir: 1, size: .92, eyes: 1, tilt: -6, wag: 0, open: Math.max(0, Math.sin(clamp((t - m.bark - .1) / .3) * Math.PI), Math.sin(clamp((t - m.bark - .55) / .3) * Math.PI), Math.sin(clamp((t - at(11, 3) - .35) / .3) * Math.PI)) }); }
    if (monday) { poseD({ x: 640, y: 714, dir: -1, size: .84, eyes: Math.sin(t * .9) > .96 ? 0 : 1, tilt: -4 + Math.sin(t * 7) * 3, open: .12 + .12 * Math.abs(Math.sin(t * 7)), wag: Math.sin(t * 11) }); put("snack", 577, 630 + Math.sin(t * 7) * 2.2, " rotate(6) scale(.8)"); }

    /* bread */
    const onPeel = between(t, at(6) - 1.2, m.oven), evening = street && dark > 0, list = spots[hall ? "hall" : street ? "street" : "shop"];
    const beat = (w) => { const q = all.find((x) => x[2] === w && t >= x[0] && t < x[0] + x[1]); return q ? Math.sin(clamp((t - q[0]) / q[1]) * Math.PI) : 0; };
    BREADS.forEach((b, i) => {
      const last = i === 5, [sx, sy, ss] = list[i], on = last ? !(shop && t < m.morning) : !oven && !evening && !late && ss > 0 && !(monday && i > 2); show("is" + b, on); if (!on) return;
      let p = { x: sx, y: sy, size: ss, time: t + i, tilt: 0, eyes: 1, lookX: 0, lookY: 0, brow: .5, worry: 0, smile: .7, mouth: [0, 0, 0], steam: shop && !late ? 1 : 0 };
      if (!last) {
        const w = i ? 1 : 0, open = sung(t, w, i), say = spoken(t, w ? "Brötchen" : "Großes Brot"), row = between(t, m.row1, at(20)), blink = Math.abs(Math.sin(t * .7 + i * 1.9)) < .035;
        p.eyes = blink ? 0 : 1; p.tilt = Math.sin(t * 1.4 + i * 1.3) * 1.6; if (open && !row) { p.mouth = open; p.eyes = w ? .1 : .1; p.squash = -beat(w) * (w ? .1 : .06); p.tilt = Math.sin(t * 3.5 + i) * 5; p.brow = 1.3; }
        if (row) { const o = Math.abs(Math.sin(t * (w ? 13 : 8) + i * 1.7)); p.mouth = [.35 + o * .6, .6, 0]; p.squash = -o * .13; p.tilt = Math.sin(t * 9 + i * 2) * 8; p.brow = .2; p.worry = -1; p.hop = w ? Math.abs(Math.sin(t * 8 + i)) * 12 : 0; p.eyes = 1; }
        if (say) { const q = api.life(say.who, { tilt: track(0, []), eyes: track(1, []), y: track(0, []) }, t); p.mouth = [Math.min(1, q.mouth[0] * 1.15), q.mouth[1], q.mouth[2]]; p.tilt += q.tilt * 1.2; p.brow = 1.2; p.hop = w && q.mouth[0] > .5 ? 7 : 0; }
        if (hall) { if (between(t, at(16), at(17))) { if (w) { p.lookY = -1; p.lookX = [0, .8, .4, -.4, -.8][i]; p.worry = -.9; p.smile = -.3; } else { p.worry = -.6; p.smile = .9; } } if (between(t, at(17), m.row1) && !w) { p.lookY = 1; p.worry = -1; p.smile = -.5; p.brow = 0; } if (t >= m.front) { const hush = t >= m.hush && t < m.ask; if (!open) { p.lookX = -.9; p.lookY = w ? 0 : .7; } if (hush) { p.brow = 1.5; p.smile = .3; } } }
        if (shop && t < m.back && t >= m.morning && !open) { p.lookX = w ? .9 : .9; p.brow = 1; } if (shop && between(t, m.sings, at(11))) { p.eyes = .1; p.worry = .9; p.smile = -.5; p.squash = .08 + .03 * Math.sin(t * 20); p.tilt = -5; }
        if (street) { p.lookX = -.4; p.smile = .9; }
      } else {
        const q = api.life("Kleines Brot", { ...small, y: () => 0 }, t); Object.assign(p, { tilt: q.tilt, eyes: q.eyes, lookX: q.lookX, lookY: q.lookY, brow: q.brow, worry: q.worry, smile: q.smile, mouth: q.mouth, nod: nodding(t) });
        if (shop && !late && !onPeel && t < m.morning + 1.2) p.steam = 1;
        if (onPeel) { const k = clamp((t - m.peel) / 1.5), e = k * k * (3 - 2 * k), px = lerp(hands.far[0] - 175, 236, e), py = lerp(hands.far[1] - 20, 446, e); put("peel", px, py, " rotate(" + f(Math.atan2(hands.far[1] - py - 10, hands.far[0] + 60 - px) * 180 / Math.PI - 5) + ")"); p.x = px; p.y = py - 2; p.size = lerp(.86, .74, e); p.steam = 0; p.shadow = 0; }
        if (oven) { p.x = 640; p.y = town.HEARTH + 22; p.size = 1.75; p.steam = 0; }
        if (shop && between(t, m.sings, at(11))) p.squash = .05 * Math.sin(t * 22);
        if (street && t < m.evening) { const k = clamp((t - at(12, 2)) / .6); p.hop = (1 - k) * 60 + Math.sin(k * Math.PI) * 10; if (t < at(12, 2)) { show("isKlein", false); return; } }
        if (evening) { p.x = lerp(388, 420, 1); p.size = .74; }
        if (hall && t >= m.front) { if (t < m.put && held) { p.x = (held.near[0] + held.far[0]) / 2 - 4; p.y = Math.max(held.near[1], held.far[1]) + 12; p.size = .74; p.shadow = 0; } else { const k = clamp((t - m.put) / .4); p.x = town.TABLE[0]; p.y = lerp(town.TABLE[1] - 26, town.TABLE[1] + 4, k); p.size = .8; } }
        if (monday && hands) { p.x = (hands.near[0] + hands.far[0]) / 2 - 8; p.y = Math.max(hands.near[1], hands.far[1]) + 8; p.size = .6; p.shadow = 0; }
        if (late) { p.x = 730; p.y = 580; p.size = 1.02; }
      }
      pose[i](p);
    });
    show("peel", onPeel); show("tray", shop && !late); put("tray", 890, 570); show("mug", late); put("mug", 590, 588);

    /* notes in the air while somebody sings well */
    const good = notes.filter((_, i) => i !== 3 && i !== 4).flat().filter((q) => t >= q[0] && t < q[0] + 1.9); show("notes", good.length > 0);
    flying.forEach((e, i) => { const q = good[i]; e.style.display = q ? "" : "none"; if (!q) return; const k = (t - q[0]) / 1.9, src = list[q[2] ? 1 + (Math.round(q[3]) % (shop ? 3 : 4)) : 0], h = q[2] ? 70 : 150; e.setAttribute("transform", "translate(" + f(src[0] + Math.sin(k * 5 + q[3]) * 22 + (q[2] ? 0 : 60)) + "," + f(src[1] - h * src[2] - 18 - k * 130) + ") scale(" + f((q[2] ? .75 : 1.1) * Math.min(1, k * 8)) + ")"); e.setAttribute("opacity", f(1 - k * k)); });

    /* laid over the picture */
    const bb = bubble(t); show("bubble", bb > .01); n.bubble.setAttribute("opacity", f(bb)); put("bubble", 740, 372, " scale(" + f(.85 + .15 * bb) + ")");
    const white = cut(t); show("cut", white > .01); n.cut.setAttribute("opacity", f(white));
    const l = labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
  function N(t, i) { return { lean: 0, lookX: 1, lookY: 0, brow: .8, worry: 0, eyes: Math.abs(Math.sin(t * .8 + i * 1.7)) < .04 ? 0 : 1, mouth: [0, 0, 0], step: 0, stride: 0, hat: 0, scarf: 0 }; }
}
