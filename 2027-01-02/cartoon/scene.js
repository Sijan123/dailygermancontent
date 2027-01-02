/*
 * Berta will fliegen.
 *
 * Three tries, each one a little better and each one "Fast!", and a duck with a stopwatch. Then they stop
 * trying: on a night without wind the lake has the sky in it, and the boat is in the middle.
 */

import { toon, toonPuppet, boat, boatPuppet, balloons, duck, duckPuppet } from "../../engine/toons.js";
import { track, lerp } from "../../engine/timeline.js";
import * as lake from "../../engine/places/lake.js";

export const gaps = { 1: 3.2, 2: .9, 3: .9, 4: 1.5, 5: .7, 6: 1.1, 7: 1.2, 8: 3.4, 9: .9, 10: 2.6, 11: .9, 12: 1.6, 13: 1.1, 14: 2.7, 15: .8, 16: 1.7, 17: 1, 18: 2.4, 19: 1.1, 20: 3.6, 21: 1.5, 22: .8, 23: 1.7, 24: 1.2, 25: 3.4, 26: 3.4, 27: .9, 28: 1, 29: .8, 30: 1.9, 31: 3.2, 32: .8 };
export const tail = 9.5;
export const extras = [];
export const words = [
  ["das Boot", "boat"], ["der Flügel, die Flügel", "wing, wings"], ["der Luftballon", "balloon"], ["der Steg, der Zaun, die Wiese", "jetty, fence, meadow"], ["pusten", "to blow"], ["das Loch", "hole"], ["das Brett, der Hammer, der Nagel", "board, hammer, nail"], ["die Welle", "wave"], ["fast", "almost"],
  ["Wir probieren es!", "Let's give it a try!"], ["Sie hat recht.", "She's right."], ["Ich bin nur ein Boot.", "I'm only a boat."]
];

/* ---- who is in it ---- */

const base = { hip: -76, blush: "#dd7f63", scarf: "#fff0c4", hat: "#0000", hatDark: "#0000" };
const LOOKS = {
  Ole: { ...base, size: .76, skin: "#eab68e", hair: "#8f8a88", style: "short", moustache: "#8f8a88", coat: "#e08a3a", dark: "#8f4f16", lit: "#ffc888", trim: "#8f4f16", trousers: "#4a5568", boots: "#3a2f2a", hand: "#eab68e", scarf: "#fff3d8", cap: "#2f4a78" },
  Lotte: { ...base, size: .56, skin: "#a86c48", blush: "#b5573a", hair: "#2a1a1c", style: "tails", fringe: false, coat: "#e0607f", dark: "#8a2a48", lit: "#ffb3c4", trim: "#ffd24d", trousers: "#4f8fa8", boots: "#ffb03a", hand: "#a86c48", scarf: "#ffd24d" },
  Dorf1: { ...base, size: .74, skin: "#f0c3a0", hair: "#c9622f", style: "bun", fringe: false, coat: "#6fa05a", dark: "#35602c", lit: "#b8dca0", trim: "#35602c", trousers: "#4a3a5c", boots: "#3a2622", hand: "#f0c3a0" },
  Dorf2: { ...base, size: .8, skin: "#7a4c34", blush: "#b5573a", hair: "#1f1a22", style: "short", coat: "#4f7fc0", dark: "#28497d", lit: "#9cc2ee", trim: "#28497d", trousers: "#5a4a3a", boots: "#3a2622", hand: "#7a4c34" },
  Dorf3: { ...base, size: .7, skin: "#e2ad84", hair: "#d9d4d2", style: "bun", glasses: true, fringe: false, coat: "#9a6fb8", dark: "#553470", lit: "#d2b2e8", trim: "#ffe3a0", trousers: "#3a4a6a", boots: "#3a2622", hand: "#e2ad84" },
  Dorf4: { ...base, size: .5, skin: "#f0c3a0", hair: "#d9b25a", style: "short", coat: "#4fae8f", dark: "#226b55", lit: "#a8e8d0", trim: "#ffd24d", trousers: "#7a5a3a", boots: "#c4473d", hand: "#f0c3a0" }
};
const PEOPLE = Object.keys(LOOKS), CROWD = ["Dorf1", "Dorf2", "Dorf3", "Dorf4"];

/* ---- things ---- */

const TOOLBOX = '<path d="M-20,-34V-50H20V-34" fill="none" stroke="#3a4456" stroke-width="6" stroke-linejoin="round"/><path d="M-40,-34H40V0H-40Z" fill="#d9503f" stroke="#7a2418" stroke-width="3" stroke-linejoin="round"/><path d="M-40,-24H40" stroke="#7a2418" stroke-width="3"/><rect x="-7" y="-29" width="14" height="11" rx="2" fill="#ffd45e" stroke="#7a2418" stroke-width="2"/><path d="M-30,-36L-44,-58M24,-36L40,-62" stroke="#a9713f" stroke-width="6" stroke-linecap="round"/><path d="M34,-66h16l4,8h-18z" fill="#8f99a3"/>';
const HAMMER = '<path d="M0,22V-44" stroke="#a9713f" stroke-width="8" stroke-linecap="round"/><path d="M-15,-58H12Q22,-56 24,-46H12V-40H-15Z" fill="#9aa5ae" stroke="#4a555d" stroke-width="2.500" stroke-linejoin="round"/>';
const BOARD = '<rect x="-54" y="-20" width="110" height="40" rx="3" fill="#d9a264" stroke="#6b4526" stroke-width="3"/><path d="M-44,-6H44M-38,8H30" stroke="#a9713f" stroke-width="2.500"/>';
const FISH = '<path d="M-26,0C-12,-16 14,-16 26,0C14,14 -12,14 -26,0Z" fill="#f09a4a" stroke="#a85a14" stroke-width="2.500"/><path d="M-22,0L-42,-13L-38,0L-42,13Z" fill="#f09a4a" stroke="#a85a14" stroke-width="2.500" stroke-linejoin="round"/><circle cx="13" cy="-3" r="4" fill="#1f2434"/><path d="M-2,-9Q-8,0 -2,9" fill="none" stroke="#a85a14" stroke-width="2"/>';
const drop = '<path d="M0,-11C8,2 8,9 0,11C-8,9 -8,2 0,-11Z"/>';
const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
const gusts = [0, 1, 2, 3, 4, 5, 6].map((i) => '<path d="M0,0q50,-14 100,0t96,-4q24,-6 18,-20q-8,-14 -22,-4" />').join("");

export function draw() {
  const sky = g("geeseNight", lake.GEESE);
  return '<defs>' + lake.PAINT + '<clipPath id="bwWater"><rect x="-400" y="-400" width="2200" height="' + (lake.MIRROR + 400) + '"/></clipPath></defs><g data-s="world">' + lake.BACK + g("geeseDay", lake.GEESE) + g("fish", FISH) +
    g("mirror", '<g transform="translate(0,' + lake.MIRROR * 2 + ') scale(1,-1)"><use href="#bwAfloat"/></g>') + '<g id="bwAfloat" clip-path="url(#bwWater)">' + sky + g("afloat", "") + '</g>' +
    g("swim", boat()) + lake.FRONT + g("drakeRing", '<ellipse rx="62" ry="9" fill="none" stroke="#e8f7fa" stroke-width="4" opacity=".8"/><ellipse rx="84" ry="14" fill="none" stroke="#e8f7fa" stroke-width="2.500" opacity=".5"/>') + g("floor", PEOPLE.map((w) => g("is" + w, toon(w, LOOKS[w]))).join("")) + g("air", "") + g("drake", duck()) + g("bunch", balloons(18, 3, 46)) +
    g("toolbox", TOOLBOX) + g("board", BOARD) + g("hammer", HAMMER) + g("pops", [0, 1, 2].map(() => '<path d="M0,-34L8,-12L30,-20L15,0L32,16L8,12L0,34L-8,12L-32,16L-15,0L-30,-20L-8,-12Z" fill="#fff3b0" stroke="#e0733c" stroke-width="4" stroke-linejoin="round"/>').join("")) +
    '<g data-s="splash" fill="#cdeef5" stroke="#5aa9c0" stroke-width="2">' + drop.repeat(18) + '</g>' + '<g data-s="gust" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75">' + gusts + '</g>' + g("chips", '<path d="M-14,-4L12,-8L16,4L-12,8Z" fill="#b9503c" stroke="#5b2019" stroke-width="2"/>'.repeat(9)) + g("label", "") + '</g>' + lake.EDGE + '<rect data-s="cut" width="1280" height="720" fill="#fff6e2"/><rect data-s="black" width="1280" height="720" fill="#0b1238"/>';
}

/* ---- the moments both the picture and the sound need ---- */

function marks(T) {
  const at = T.at, end = T.end;
  const m = { geese: at(3) - .5, duck1: at(5) - .3, jetty: at(6) - .4, house: at(6, 4) - .2, back: at(7) - .45, hill: at(8) - 2.55, wings: at(8, 6) - .1, push: at(9) - .35, roll: at(9, 1) - .15, jump: at(9, 11) + .05, tue: at(12) - .7, tied: at(13) - .5, rise: at(13, 2), peck: at(13, 5) - .1, pop: end(13) + .15, wed: at(16) - .75, breath: at(16, 7) - .1, blow: at(16, 12) - .05, fly: at(17) - .15, crash: end(17) + .2,
    shed: at(20) - 2.55, walk: at(20) - 1.1, patch: at(20, 7), knock: at(20, 9), sad: at(21) - .5, night: at(23) - .8, out: at(25, 8) + .2, far: at(25) - 2.55, geese2: at(29) + .1, dawn: at(31) - 2, again: end(32) + 2 };
  m.splash1 = m.jump + 1.3; m.fall = m.pop + .55; m.splash2 = m.pop + 1.25; m.down = m.crash + .75;
  return m;
}
const KNOCKS = 4;

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T), D = T.duration;
  return { beds: [["sea", 0, m.hill, .09], ["birds", 0, m.hill, .13], ["birds", m.hill, m.tue, .16], ["sea", m.tue, m.shed, .09], ["birds", m.tue, m.shed, .1], ["fire", m.shed, m.night, .06], ["night", m.night, at(24) + .5, .12], ["sea", m.night, at(24) + .2, .07], ["sea", m.dawn, m.again, .08], ["birds", m.dawn, m.again, .22]],
    cues: [["splash", at(2, 3) + .75, .16], ["hop", at(2, 3), .14], ["geese", m.geese + .3, .2], ["geese", m.geese + 2.9, .14], ["quack", m.duck1 - .05, .22], ["door", m.house + .1, .22], ["lever", m.back + .5, .22], ["hammer", at(8, 2), .22], ["hammer", at(8, 2) + .4, .2], ["hammer", at(8, 2) + .8, .2], ["fluff", m.wings, .25],
      ["rolling", m.jump - 3.2, .3], ["gust", m.jump - .1, .3], ["splash", m.splash1, .5], ["click", at(10) - .35, .35], ["giggle", at(12, 4) + .2, .12], ["hop", m.rise, .18], ["gust", m.rise + .3, .14], ...[0, .4, .8, 1.2].map((d) => ["fluff", m.peck + .1 + d, .16]), ...[0, .16, .28, .38, .48].map((d, i) => ["pop", m.pop + d, .5 - i * .05]), ["quack", m.pop + .25, .25], ["splash", m.splash2, .5], ["click", at(14, 1) - .2, .3],
      ["breath", m.breath, .5], ["puff", m.blow, .5], ["gust", m.fly, .3], ["gust", at(17, 5), .2], ["smash", m.crash, .55], ["thump", m.down - .2, .4], ["click", at(18) - .25, .35], ["paws", at(19) + .2, .2], ["paws", at(19) + .6, .2],
      ["paws", m.walk, .2], ["paws", m.walk + .5, .2], ["lever", m.patch, .2], ...Array.from({ length: KNOCKS }, (_, i) => ["hammer", m.knock + .22 + i * .5, .28]), ["splash", at(23, 7) - .2, .14], ["click", m.out, .35], ["musicbox", m.out + 1, .13], ["geese", m.geese2 + 1, .1], ["dot", at(30, 1), .1], ["dot", at(30, 1) + 1, .1], ["dot", at(30, 1) + 2, .08], ["musicbox", m.geese2 + 1.8, .09], ["geese", m.again + 1.6, .12], ["musicbox", m.again + .2, .16], ["quack", m.again - .85, .16]].filter((c) => c[1] >= 0 && c[1] < D) };
};

export function stage(svg, T, api) {
  const n = {}; svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { const p = clamp(x); return p * p * (3 - 2 * p); }, between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const shots = [[0, "shore"], [m.hill, "hill"], [m.tue, "shore"], [m.shed, "shed"], [m.night, "night"], [m.dawn, "shore"], [m.again, "night"]], placeAt = (t) => shots.filter((s) => s[0] <= t).pop()[1];

  /* ---- faces ---- */
  const face = { lean: 0, tilt: 0, lookX: .8, lookY: 0, brow: .5, worry: 0, smile: .6, eyes: 1, y: 0 };
  const act = (keys) => Object.fromEntries(Object.entries(face).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const faces = {
    Berta: act({
      lookX: [.6, [[at(2, 3), -.6, .3], [at(2, 7), .6, .4], [m.geese, -.8, .3], [end(3), .8, 2.5], [at(4) - .3, -1, .3], [m.duck1, -.9, .3], [m.jetty, .9, 0], [m.hill, -.2, 0], [m.push, .9, 0], [at(11) - .4, .8, .3], [m.tue, .9, 0], [m.tied, .2, 0], [m.peck + .6, .5, .5], [at(14) - .5, .9, .3], [m.wed, -.9, 0], [m.fly, 1, .3], [m.down, .3, .3], [m.shed, -.9, 0], [m.sad, -.2, .4], [at(22, 2), -.9, .4], [m.night, .6, 0], [at(26), -.5, .3], [at(26, 3), .6, .4], [at(29), -.6, .3], [at(29, 2), .6, .5], [m.dawn, .8, 0]]],
      lookY: [0, [[at(2, 3), .8, .3], [at(2, 7), -1, .4], [m.duck1, .2, .3], [m.jetty, 0, 0], [m.hill, -.1, 0], [m.wings, -.6, .3], [m.push, .5, 0], [m.jump, -.5, .2], [m.splash1, 0, .2], [m.tied, -1, 0], [m.rise + .6, .7, .5], [m.peck + .5, -1, .4], [m.pop + .2, .9, .2], [m.splash2, 0, .2], [m.wed, 0, 0], [m.fly + .8, .8, .5], [at(17, 12), 0, .2], [m.down, .5, .3], [at(21), .9, .4], [at(22, 3), -.2, .5], [at(24), 0, .3], [at(26), .9, .4], [at(27), -1, .5], [at(27, 7), 1, .6], [at(28, 2), 0, .5], [at(29, 1), -.9, .5], [m.dawn, -.1, 0]]],
      brow: [.5, [[at(2, 7), 1.2, .4], [at(4), 1.5, .3], [m.duck1, .2, .3], [m.back, 1.4, 0], [m.wings, 1.7, .3], [m.jump - .6, 1.9, .3], [m.splash1, .9, .3], [at(11), 1.6, .2], [m.tied, 1, 0], [m.rise, 1.9, .3], [m.peck + .6, 1.1, .4], [m.pop, 2, .1], [at(15), 1.6, .2], [m.wed, 1, 0], [m.fly, 1.9, .3], [at(17, 12), 2.1, .2], [m.down, .2, .2], [m.shed, .4, 0], [at(22, 4), 1, .5], [m.night, .6, 0], [at(26), 1.6, .3], [at(27), 1.9, .5], [at(29), 2, .3], [m.dawn, .9, 0], [at(32), 1.5, .3]]],
      worry: [0, [[at(4), .4, .3], [m.duck1, .8, .3], [m.back, 0, 0], [m.jump - .6, .4, .3], [m.splash1, 0, .3], [m.pop, .8, .1], [m.splash2, 0, .3], [at(17, 12), 1, .2], [m.down, 1, .2], [at(22, 4), .3, .5], [m.night, .2, 0], [at(26), .5, .3], [at(27), 0, .4]]],
      smile: [.7, [[at(2, 7), .4, .4], [at(4), .5, .3], [m.duck1, -.4, .3], [m.back, 1, 0], [m.wings, 1.2, .3], [m.jump - .6, .6, .3], [m.jump, 1.3, .2], [m.splash1, .4, .2], [at(11), 1.2, .2], [m.tied, .8, 0], [m.rise, 1.4, .3], [m.pop, -.4, .1], [m.splash2, .3, .3], [at(15), 1.2, .2], [m.wed, .9, 0], [m.fly, 1.4, .3], [at(17, 12), -.4, .2], [m.down, -.9, .2], [at(22, 5), 0, .6], [m.night, .2, 0], [at(26), .2, .3], [at(27), .6, .6], [at(29), 1.4, .3], [m.dawn, 1.1, 0], [at(32, 3), 1.4, .3]]],
      eyes: [1, [[m.geese, 1.1, .3], [m.jump - .6, 1.2, .2], [m.splash1, .1, .1], [m.splash1 + .5, 1, .3], [m.pop, 1.25, .1], [m.splash2, .1, .1], [m.splash2 + .5, 1, .3], [at(17, 12), 1.3, .15], [m.crash, .1, .08], [m.down + .3, .6, .4], [m.shed, .8, 0], [at(21), .6, .4], [at(22, 4), .95, .5], [at(27), 1.15, .5], [m.dawn, .95, 0], [at(32, 3), .8, .3]]]
    }),
    Ole: act({
      tilt: [0, [[at(4, 1), 8, .4], [m.jetty, 6, 0], [at(6, 2), 10, .6], [m.back, -5, 0], [at(7, 2), 6, .3], [at(7, 4), -6, .3], [m.push, 0, 0], [m.tue, 5, 0], [m.rise, -12, .5], [m.pop, -4, .2], [m.splash2, 6, .3], [m.wed, 0, 0], [m.breath, -12, .5], [m.blow, 8, .2], [m.shed, 4, 0], [at(21, 1), 8, .5], [at(22), -6, .3], [at(22, 3), 7, .3], [at(22, 6), -5, .3], [at(22, 9), 5, .3], [at(23, 9), 14, .5], [end(23), 0, .5], [at(25, 5), 0, .3], [at(26, 2), 8, .5], [at(27), -14, .6], [at(27, 7), 12, .6], [at(28), -4, .4], [at(28, 7), -10, .4], [at(28, 9), 4, .4], [m.dawn, 16, 0], [m.again, -8, 0]]],
      lookX: [.8, [[m.jetty, .2, 0], [m.house, -.2, 0], [m.back, .9, 0], [at(25, 4), -.9, .3], [at(26), .8, .4]]], lookY: [0, [[at(2, 7), -.7, .5], [at(4, 1), .6, .4], [m.jetty, -.7, 0], [m.house, 0, 0], [m.rise, -.9, .4], [m.splash2, .5, .3], [m.wed, 0, 0], [m.shed, .3, 0], [at(23, 9), 1, .4], [end(23), 0, .5], [at(26, 2), .8, .4], [at(27), -1, .6], [at(27, 7), 1, .6], [at(28), 0, .4], [at(28, 7), -1, .4], [m.again, -.8, 0]]],
      brow: [.4, [[at(4, 1), 1.6, .4], [m.jetty, .2, 0], [at(6, 3), 1.6, .3], [m.back, 1.2, 0], [m.push, .8, 0], [m.rise, 1.9, .3], [m.pop, 2, .1], [m.wed, .5, 0], [m.breath, 1.6, .4], [m.shed, .4, 0], [at(21, 1), 1, .4], [at(22), 1.5, .3], [m.night, .5, 0], [at(26, 2), 1.3, .4], [at(27), 2, .5], [m.dawn, .4, 0], [m.again, 1.3, 0]]], worry: [0, [[m.pop, .8, .1], [m.splash2 + .8, 0, .4], [at(19), 1, .2], [m.shed, .2, 0], [at(21, 2), .8, .4], [at(22), 0, .3]]],
      smile: [.6, [[at(4, 1), .1, .4], [m.jetty, 0, 0], [m.back, 1, 0], [m.push, .8, 0], [m.rise, 1.2, .3], [m.pop, -.5, .1], [m.wed, .8, 0], [at(19), -.7, .2], [m.shed, .2, 0], [at(22), .9, .3], [m.night, .4, 0], [at(27), .9, .5], [at(28, 9), 1.3, .3], [m.dawn, .4, 0], [m.again, 1.2, 0]]], eyes: [1, [[at(27), 1.15, .5], [m.dawn, 0, 0], [at(32, 1), 0, 0], [at(32, 3), .9, .5], [m.again, 1, 0]]]
    }),
    Lotte: act({ tilt: [0, [[m.rise, -12, .4], [m.pop, 0, .2], [m.wed, 0, 0], [m.breath, -14, .5], [m.blow, 9, .2], [at(31), -7, .3], [at(31, 2), 7, .3], [at(31, 5), -6, .3], [at(32), 5, .3], [m.again, -10, 0]]], lookY: [0, [[m.rise, -1, .4], [m.splash2, .2, .3], [m.again, -.9, 0], [m.again + 3, .9, .6], [m.again + 5, -.8, .6]]], brow: [.9, [[m.rise, 2, .3], [m.wed, .8, 0], [m.breath, 1.8, .4], [at(31), 1.5, .2], [at(32, 2), 2, .3], [m.again, 1.9, 0]]], smile: [1, [[m.pop, -.4, .1], [m.wed, .9, 0], [at(31), .9, 0], [at(32, 2), 1.4, .3], [m.again, 1.4, 0]]], eyes: [1, [[m.again, 1.15, 0]]] }),
    Ente: act({
      tilt: [0, [[at(5), -9, .15], [at(5, 2), 7, .25], [at(5, 4), -5, .25], [at(10) - .6, 9, .3], [at(10), -4, .2], [at(10, 1), 5, .2], [m.peck, -8, .4], [m.pop - .25, -16, .2], [m.pop, 18, .08], [m.pop + .2, -6, .3], [at(14), -12, .12], [at(14, 1), 8, .4], [at(18) - .5, 9, .3], [at(18), -4, .2], [at(18, 1), 6, .3], [at(21, 2), -5, .4], [at(22, 1), 14, .6], [m.night, 0, 0], [at(26, 2), 12, .4], [at(27), -14, .6], [at(30), 10, .4], [at(30, 6), -12, .6], [m.dawn, 10, 0], [at(32, 2), -6, .3], [m.again - 1, 5, .3], [m.again, -12, 0]]],
      lookX: [.8, []], lookY: [0, [[at(10) - .6, .9, .2], [at(10), 0, .2], [m.peck, -.6, .3], [at(14, 1) - .2, .9, .2], [end(14), 0, .4], [at(18) - .5, .9, .2], [at(18), 0, .2], [at(22, 1), .9, .5], [m.night, 0, 0], [at(26, 2), .8, .4], [at(27), -1, .6], [at(30), .9, .4], [at(30, 6), -1, .6], [m.dawn, 0, 0], [m.again, -1, 0]]],
      brow: [0, [[at(5), 1.2, .2], [at(10) - .6, 0, .2], [m.peck, 1.6, .4], [m.pop, 2.5, .08], [at(14, 1), .8, .4], [at(18) - .5, .3, .2], [at(22, 1), -.3, .4], [at(26, 2), 1.5, .4], [at(27), 2.2, .5], [at(30), .8, .4], [at(30, 6), 2.2, .5], [m.dawn, 0, 0], [at(32, 2), 1.8, .2], [m.again, 2, 0]]], eyes: [.55, [[at(5), .75, .2], [m.hill, .5, 0], [m.splash1, .05, .08], [m.splash1 + .6, .45, .3], [m.peck, .9, .4], [m.pop, 1, .08], [at(14, 1), .5, .5], [m.wed, .55, 0], [m.fly, .9, .3], [at(18) - .5, .5, .3], [m.shed, .6, 0], [at(22, 1), .4, .5], [m.night, .6, 0], [at(26, 2), 1, .3], [at(30, 1), .55, .3], [at(30, 6), 1, .4], [m.dawn, .05, 0], [at(32, 1), .55, .3], [at(32, 3), 1, .3], [m.again, 1, 0]]]
    }),
    Dorf1: act({ tilt: [0, [[m.breath, -12, .5], [m.blow, 8, .2]]], brow: [.8, [[m.breath, 1.8, .4]]], smile: [.9, []] }), Dorf2: act({ tilt: [0, [[m.breath, -14, .5], [m.blow, 7, .2]]], brow: [.8, [[m.breath, 1.8, .4]]], smile: [.9, []] }), Dorf3: act({ tilt: [0, [[m.breath, -10, .5], [m.blow, 9, .2]]], brow: [.8, [[m.breath, 1.8, .4]]], smile: [.9, []] }), Dorf4: act({ tilt: [0, [[m.breath, -15, .5], [m.blow, 8, .2]]], brow: [.8, [[m.breath, 1.8, .4]]], smile: [.9, []] })
  };

  /* ---- where the boat is ---- */
  const S = .92, SH = .8, bob = (t, k = 1) => Math.sin(t * 1.3) * 4 * k, rock = (t, k = 1) => Math.sin(t * 1.05 + 1) * 1.6 * k, W = lake.WATERLINE - 20;
  const X1 = track(470, [[.3, 800, 7]]), RISE = track(W, [[m.rise, 318, m.pop - m.rise]]), FX = track(640, [[m.blow + .2, 690, m.fly - m.blow], [m.fly, 1165, at(17, 4) - m.fly + .1], [at(17, 4) + .1, 1530, at(17, 7) - at(17, 4)]]), FY = track(W, [[m.fly, 322, 1.3], [at(17, 5), 296, 1.2], [at(17, 11), 300, .6], [at(17, 12), 440, m.crash - at(17, 12)]]);
  const flightX = (t) => { const a = m.fly, b = at(17, 4) + .1, c = at(17, 7) + .1, d = m.crash, lin = (x0, x1, t0, t1) => lerp(x0, x1, clamp((t - t0) / (t1 - t0))); return t < a ? lerp(640, 690, ease((t - m.blow) / (a - m.blow))) : t < b ? lerp(690, 1165, Math.pow(clamp((t - a) / (b - a)), 1.3)) : t < c ? lin(1165, 1530, b, c) : lin(1530, 1842, c, d); };
  const rollX = (t) => lerp(250, 876, Math.pow(clamp((t - m.roll) / (m.jump - m.roll)), 2.1)), NX = track(270, [[m.night, 640, end(23) - m.night + .3]]);
  const boatAt = (t) => {
    const p = { size: S, rot: rock(t), x: 830, y: W + bob(t), l: "swim", pole: 0, light: 0 };
    if (t < m.hill) return { ...p, x: X1(t) };
    if (t < m.jump) { const x = rollX(t), gy = lake.slopeY(x), a = Math.atan2(lake.slopeY(x + 70) - lake.slopeY(x - 70), 140), h = 70 * SH, shake = t > m.roll ? Math.sin(t * 50) * 1.2 * clamp((t - m.roll) / 2) : 0; return { ...p, size: SH, x: x + Math.sin(a) * h, y: gy - Math.cos(a) * h + shake, rot: a * 180 / Math.PI, wings: t >= m.wings, flap: t < m.push ? 10 * Math.sin((t - m.wings) * 5) * Math.exp(-(t - m.wings)) : Math.sin(t * 9) * 12 * clamp((t - m.roll) / 2), wheels: 1, roll: x * 3, l: "air" }; }
    if (t < m.tue) { const q = (t - m.jump) / (m.splash1 - m.jump), y0 = lake.slopeY(876) - 70 * SH; if (q < 1) return { ...p, size: SH, x: lerp(880, 1026, q), y: lerp(y0, 618, q * q) - Math.sin(q * Math.PI) * 90, rot: lerp(-10, 16, q), wings: 1, flap: Math.sin(t * 24) * 34, wheels: 1, roll: t * 400, l: q < .8 ? "air" : "swim" }; const d = Math.exp(-(t - m.splash1) * 1.8); return { ...p, size: SH, x: 1026, y: 618 + bob(t) + d * 26 * Math.cos((t - m.splash1) * 7), rot: rock(t) + d * 9 * Math.cos((t - m.splash1) * 6), wings: 1, flap: -26 + Math.sin(t * 2) * 3 }; }
    if (t < m.wed) { if (t < m.rise) return { ...p, tied: t >= m.tied }; if (t < m.fall) return { ...p, tied: 1, y: RISE(t) + bob(t, 1.5), rot: Math.sin(t * 1.7) * 3 }; const q = (t - m.fall) / (m.splash2 - m.fall); if (q < 1) return { ...p, tied: 1, y: lerp(318, W, q * q), rot: Math.sin(q * 3) * 8 }; const d = Math.exp(-(t - m.splash2) * 1.8); return { ...p, y: p.y + d * 30 * Math.cos((t - m.splash2) * 7), rot: p.rot + d * 9 * Math.cos((t - m.splash2) * 6) }; }
    if (t < m.shed) { if (t < m.crash) { const on = t >= m.fly; return { ...p, x: flightX(t), y: FY(t) + bob(t, on ? 2 : 1), rot: on ? -5 + Math.sin(t * 2.3) * 4 : rock(t), wings: 1, flap: on ? Math.sin(t * 15) * 24 : Math.sin(t * 3) * 6, l: on ? "air" : "swim" }; } const q = clamp((t - m.crash) / (m.down - m.crash)), d = Math.exp(-(t - m.down) * 4); return { ...p, x: lerp(1842, 1776, q), y: lerp(440, 612, q * q) - (q >= 1 ? Math.abs(Math.sin((t - m.down) * 9)) * 14 * d : 0), rot: lerp(-4, 5, q), wings: 1, flap: -34, hole: 1, l: "air" }; }
    if (t < m.night) return { ...p, x: 690, y: 492, size: 1.16, rot: -1, hole: t < m.patch, patch: t >= m.patch, l: "swim" };
    if (t >= m.dawn && t < m.again) return { ...p, patch: 1, pole: 1 };
    const late = t >= m.far, calm = 1 - ease((t - at(24)) / 3); return { ...p, x: t < m.far ? NX(t) : 640, y: lake.MIRROR - 24, rot: rock(t, .35 + calm * .6), size: .9, patch: 1, pole: 1, light: t < m.out ? .92 + .08 * Math.sin(t * 9) : Math.max(0, 1 - (t - m.out) / .25), l: "afloat", late };
  };

  /* ---- where people are ---- */
  const N0 = [12, 96], F0 = [20, 94];
  const aboard = (more) => (t) => ({ l: "seat", x: -42, y: 22, dir: 1, near: N0, far: [60, 62], ...(typeof more === "function" ? more(t) : more) });
  const stand = (x, y, dir, more) => (t) => ({ l: "floor", x, y, dir, near: N0, far: F0, ...(typeof more === "function" ? more(t) : more) });
  const hands = (near, far) => { const a = track(...near), b = track(...far); return (t) => ({ near: a(t), far: b(t) }); };
  const walk = (x0, x1, y, from, len, more) => (t) => { const q = clamp((t - from) / len), e = ease(q), v = Math.abs(x1 - x0) * 6 * q * (1 - q) / len; return { l: "floor", x: lerp(x0, x1, e), y, dir: x1 < x0 ? -1 : 1, near: N0, far: F0, step: Math.min(1, v / 130), stride: lerp(x0, x1, e) * .06, ...(typeof more === "function" ? more(t) : more) }; };
  const cheer = (from, to) => (t) => ({ hop: between(t, from, to) ? Math.abs(Math.sin((t - from) * 7)) * 20 : 0 }), away = () => null;
  const blowing = (x, y, i) => (t) => { const b = clamp((t - m.breath) / .9), w = between(t, m.blow, m.fly + 1.2), up = t > m.fly + 1.2 && t < m.crash; return { l: "floor", x, y, dir: 1, near: w ? [40, 10] : [12, 96 - 20 * b], far: up ? [66, -54] : w ? [58, 4] : [20, 94 - 20 * b], lean: w ? 10 + Math.sin(t * 20 + i) * 1.2 : t < m.blow ? -9 * ease(b) : 0, hop: up ? Math.abs(Math.sin(t * 6 + i)) * 14 : 0, blow: w, full: between(t, m.breath + .2, m.blow) }; };
  const hit = (t) => { const q = (t - m.knock) / .5; return q < 0 || q > KNOCKS ? .5 : Math.abs(Math.cos(q * Math.PI)) ** .7; };     // 0 is on the nail
  const plan = {
    Ole: [[0, aboard(hands([N0, []], [[64, 58], [[at(4, 1) + .2, [70, 40], .5]]]))], [m.jetty, stand(1092, lake.DECK, -1, hands([N0, []], [[44, 2], [[at(6, 3), [50, -40], .3]]]))], [m.house, walk(2210, 1900, 640, m.house + .15, 2.3, { near: [14, 90] })], [m.back, stand(1092, lake.DECK, -1, hands([[14, 92], []], [[56, 30], [[at(7, 2), [84, -14], .3], [end(7), [60, 40], .5]]]))],
      [m.hill, (t) => { const q = between(t, at(8, 1), m.wings - .1) ? Math.sin(t * 15) : 0; return { l: "floor", x: 482, y: lake.slopeY(482) + 4, dir: -1, near: N0, far: t >= m.wings ? [66, -50 + Math.sin(t * 8) * 8] : [74, -26 - q * 24], tool: t < m.wings }; }], [m.push, (t) => ({ l: "floor", x: lerp(64, 200, ease((t - m.roll) / 1.1)), y: lake.slopeY(lerp(64, 200, ease((t - m.roll) / 1.1))) + 3, dir: 1, step: between(t, m.roll, m.roll + 1.1) ? 1 : 0, stride: t * 13, lean: t < m.roll + 1 ? 12 : 0, near: t < m.roll + 1 ? [70, 10] : [-50, -50], far: t < m.roll + 1 ? [84, 6] : [64, -56], hop: t > m.roll + 1.4 ? Math.abs(Math.sin(t * 7)) * 16 : 0 })],
      [m.tue, stand(1046, lake.DECK, 1, hands([N0, []], [[30, 80], [[at(12, 4), [78, -34], .3], [at(12, 9), [50, 30], .5]]]))], [m.tied, (t) => ({ ...stand(1112, lake.DECK, -1, hands([N0, []], [[78, -20], [[m.rise, [70, -60], .3], [m.pop, [40, -6], .2], [m.splash2 + .5, F0, .5]]]))(t), ...cheer(m.rise + .3, m.peck)(t) })], [m.wed, blowing(394, 668, 0)], [m.crash + .6, away], [at(19) - .3, walk(1180, 1478, 636, at(19) - .3, 1.6, { near: [-20, 60], far: [60, 10] })],
      [m.shed, away], [m.walk, walk(190, 556, 656, m.walk, 1.9, { near: [30, 66], far: [58, 40], carry: 1 })], [m.walk + 1.9, (t) => { const h = t < m.knock ? .6 : hit(t); return { l: "floor", x: 556, y: 656, dir: 1, near: [56, 40], far: t < m.patch ? [70, 20] : [lerp(92, 70, h), lerp(10, -40, h)], lean: 4, carry: t < m.patch, tool: t >= m.patch + .1, swing: h }; }], [m.sad, stand(556, 656, 1, hands([N0, []], [[74, 22], [[at(22, 1), [90, 10], .4], [at(22, 3), [84, 26], .25], [at(22, 5), [90, 8], .25], [at(22, 7), [84, 26], .25]]]))],
      [m.night, aboard(hands([N0, [[at(25, 5), [-62, -10], .5], [m.out + .4, N0, .6], [at(28), [-60, 20], .5], [at(28, 7), [-66, -50], .5], [at(29, 3), [-30, 70], .6]]], [[62, 58], [[at(23, 9), [70, 50], .5], [at(27), [70, 20], .6], [at(28), [74, -20], .5], [at(28, 7), [72, -60], .5], [at(29, 3), [68, 40], .6]]]))], [m.dawn, aboard({ near: [20, 88], far: [40, 70] })], [m.again, aboard({ x: -72, near: N0, far: [64, 50] })]],
    Lotte: [[0, away], [m.tue, walk(1440, 1256, lake.DECK, m.tue + .1, 2.5, { near: [30, 30], far: [60, -6], bunch: 1 })], [m.tied, (t) => ({ ...stand(1236, lake.DECK, -1, hands([N0, [[m.rise, [-50, -50], .3], [m.pop, N0, .3]]], [[60, -10], [[m.rise, [66, -56], .3], [m.pop, [40, 0], .2], [m.splash2 + .5, F0, .5]]]))(t), ...cheer(m.rise, m.pop)(t) })], [m.wed, blowing(306, 690, 1)], [m.crash + .6, away], [m.dawn, walk(1380, 1080, lake.DECK, m.dawn + .1, 1.7, { near: N0, far: F0 })], [m.dawn + 1.8, (t) => ({ ...stand(1080, lake.DECK, -1, hands([N0, [[at(32, 3), [-50, -40], .3]]], [[84, -30], [[at(31, 2), [70, 20], .3], [at(32, 3), [66, -54], .3]]]))(t), ...cheer(at(32, 3), m.again)(t) })], [m.again, aboard({ x: 46, y: 6, near: N0, far: [60, 30] })]],
    Dorf1: [[0, away], [m.wed, blowing(60, 640, 2)], [m.crash + .6, away]], Dorf2: [[0, away], [m.wed, blowing(146, 630, 3)], [m.crash + .6, away]], Dorf3: [[0, away], [m.wed, blowing(236, 646, 4)], [m.crash + .6, away]], Dorf4: [[0, away], [m.wed, blowing(190, 704, 5)], [m.crash + .6, away]]
  };

  /* ---- the duck ---- */
  const swim = (x, y, dir, size, more) => (t) => ({ x: x + Math.sin(t * .6) * 6, y: y + Math.sin(t * 1.5) * 3, dir, size, ring: 1, ...more }), flap = (t) => 30 + Math.sin(t * 24) * 44;
  const ducks = [[0, (t) => swim(lerp(400, 556, ease(t / 10)), 656, 1, .9)(t)], [m.hill, swim(1270, 690, -1, .92)], [m.tue, swim(556, 656, 1, .9, { count: 1 })], [m.peck, (t) => { const q = clamp((t - m.peck) / (m.pop - m.peck)), e = ease(q * 1.15); return { x: lerp(556, 690, e), y: lerp(656, RISE(t) - 214, e), dir: 1, size: .9, wing: flap(t), rot: -12 * Math.sin(q * 3), count: "" }; }],
    [m.pop, (t) => { const q = clamp((t - m.pop) / 1.15); return q < 1 ? { x: lerp(690, 556, q), y: lerp(104, 656, q * q) - Math.sin(q * 3.14) * 30, dir: 1, size: .9, wing: 80 + Math.sin(t * 30) * 12, rot: -q * 360 } : { ...swim(556, 656, 1, .9)(t), count: t >= at(14, 1) - .2 ? 10 : "" }; }], [m.wed, swim(560, 690, 1, .8, { count: "" })], [m.crash + .9, (t) => ({ x: 1366, y: 676, dir: 1, size: .95, feet: 1, count: 20, wing: 0 })], [m.shed, (t) => ({ x: 1040, y: 664, dir: -1, size: 1.05, feet: 1, count: 20 })],
    [m.night, (t) => ({ x: lerp(70, 400, ease((t - m.night) / (end(23) - m.night + .4))) + Math.sin(t * .6) * 4, y: lake.MIRROR + 4, dir: 1, size: .62, l: "afloat" })], [m.far, (t) => ({ x: 372 + Math.sin(t * .6) * 5, y: lake.MIRROR + 4, dir: 1, size: .62, l: "afloat", count: between(t, at(30), m.dawn) ? Math.min(Math.floor(Math.max(0, t - at(30, 1))) + 1, 4) : "" })], [m.dawn, swim(556, 656, 1, .9)], [m.again, (t) => ({ x: 380 + Math.sin(t * .6) * 5, y: lake.MIRROR + 4, dir: 1, size: .62, l: "afloat", count: "" })]];
  const count1 = (t) => (between(t, at(10) - .5, m.tue) ? 1 : between(t, m.hill, m.tue) ? 0 : null);

  /* ---- the camera ---- */
  const camera = track([700, 330, 1.02], [
    [.5, [860, 360, 1.25], 5], [at(2), [880, 480, 1.6], 1.5], [at(2, 7), [860, 420, 1.45], 1], [m.geese, [860, -20, 1.15], 1.6], [end(3) + .1, [850, 450, 1.55], 1.3], [m.duck1, [650, 520, 1.7], 0], [m.jetty, [1010, 430, 1.45], 0], [m.house, [2080, 480, 1.25], 0], [m.back, [1000, 430, 1.5], 0],
    [m.hill, [500, 330, 1.05], 0], [at(8), [340, 250, 1.5], 1.2], [m.push, [420, 330, 1.2], 0], [at(9, 5), [700, 400, 1.15], 1.6], [m.jump - .2, [940, 440, 1.25], .8], [m.splash1, [1080, 500, 1.5], .5], [at(10) - .6, [1230, 600, 2.3], 0], [at(11) - .25, [1060, 560, 2], 0],
    [m.tue, [1120, 400, 1.3], 0], [at(12, 8), [1180, 410, 1.6], 1.2], [m.tied, [880, 360, 1.15], 0], [m.rise + .3, [890, 170, 1.05], 2.6], [m.fall, [860, 430, 1.25], .5], [at(14) - .25, [570, 590, 2.4], 0], [at(15) - .25, [900, 480, 1.55], 0],
    [m.wed, [430, 480, 1.2], 0], [at(16, 6), [310, 500, 1.5], 1], [m.blow - .05, [500, 440, 1.2], .5], [m.crash, [1720, 420, 1.2], .01], [m.crash + .3, [1800, 480, 1.35], .5], [at(18) - .55, [1390, 590, 2.5], 0], [at(19) - .3, [1760, 540, 1.5], 0], [at(19, 6), [1800, 590, 2.15], 1.2],
    [m.shed, [560, 380, 1.1], 0], [at(20, 3), [630, 460, 1.55], 1.4], [m.sad, [800, 450, 1.7], 0], [at(22) - .15, [660, 440, 1.7], .5], [at(22, 5), [720, 440, 1.45], 1.5],
    [m.night, [400, 370, 1.35], 0], [at(23, 4), [600, 350, 1.4], 3.5], [at(24), [640, 380, 1.15], 2.5], [m.far, [640, 385, 1.3], 0], [at(25), [610, 325, 1.55], 2.4], [m.out + .4, [650, 350, 1.4], 1.4], [at(26) - .2, [700, 370, 1.34], 1], [at(27) - .2, [640, 400, 1.02], 2.4], [at(28) - .2, [610, 340, 1.45], .9], [at(28, 6), [640, 390, 1.15], 1.3], [at(29) - .15, [710, 360, 1.45], .5], [end(29), [640, 400, 1.02], 1.5], [at(30) - .1, [318, 385, 2.4], 1.1], [at(30, 7), [560, 400, 1.15], 2.6],
    [m.dawn, [980, 400, 1.15], 0], [m.dawn + .5, [980, 440, 1.45], 1.6], [at(32) - .15, [900, 530, 1.75], .6], [at(32, 3), [880, 480, 1.35], 1.2], [m.again, [620, 350, 1.35], 0], [m.again + .8, [640, 400, 1], 5]
  ]);
  const flips = [m.duck1, m.jetty, m.house, m.back, m.hill, m.push, m.tue, m.tied, at(14) - .25, m.wed, at(18) - .55, m.shed, m.sad, m.night, m.far, m.dawn, m.again], soft = [m.duck1, m.house, at(14) - .25, at(18) - .55];
  const cut = track(0, flips.flatMap((c) => [[c - .14, soft.includes(c) ? .6 : 1, .13], [c + .02, 0, c === m.again ? .8 : .26]]));
  const labels = [
    { at: at(8, 6) + .5, text: "die Flügel", x: 200, y: 160, up: true, until: 1.3 }, { at: at(17, 4) + .1, text: "der Steg", x: 1180, y: 520, up: false, until: 1.1 }, { at: at(17, 7) + .1, text: "der Zaun", x: 1530, y: 560, up: false, until: 1.1 }, { at: at(19, 12) - .1, text: "das Loch", x: 1772, y: 664, up: false, until: 1.5 }, { at: at(20, 5), text: "der Hammer", x: 620, y: 372, up: true, until: 1.3 }
  ];
  const mirror = track(0, [[at(24), .35, 2.6], [m.out + .3, 1, 2.8]]), travel = (t) => { if (t >= m.again) return 4000 + (t - m.again) * 74; const u = Math.max(0, t - at(27)); return 340 + (u < 5 ? 62 * u * u / 10 : 62 * (u - 2.500)); };

  const bunches = [[-118, 2], [14, 5], [132, 8]], tiedTo = n.swim.querySelector('[data-t="tied"]'); tiedTo.innerHTML = bunches.map(([x, seed]) => '<g transform="translate(' + x + ',-64)">' + balloons(9, seed, 150) + '</g>').join(""); const ties = [...tiedTo.children];
  const boatNode = n.swim.firstElementChild, seat = boatNode.querySelector('[data-t="seat"]');
  const poseBoat = boatPuppet(svg), poseDuck = duckPuppet(svg), pose = Object.fromEntries(PEOPLE.map((w) => [w, toonPuppet(svg, w, LOOKS[w])])), alive = lake.alive(n, api.calm), drops = [...n.splash.children], chips = [...n.chips.children], streaks = [...n.gust.children], pops = [...n.pops.children], duckNode = n.drake.firstElementChild;
  let boatIn = "swim", duckIn = "drake", order = "";

  return function render(t) {
    const held = api.calm ? flips.concat(0).filter((c) => c <= t).pop() + .6 : t, where = placeAt(t), width = lake.WIDTH[where], ceiling = where === "shore" ? -500 : 0;
    let [cx, cy, z] = camera(held);
    if (between(held, m.blow + .4, m.crash)) { const q = ease((held - m.blow - .4) / 1.6), b = boatAt(held); cx = lerp(cx, b.x + 60, q); cy = lerp(cy, 400, q); z = lerp(z, 1.12, q); }
    const hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(width - hw, cx)), y = Math.max(ceiling + hh, Math.min(720 - hh, cy)), jolt = t > m.crash && !api.calm ? Math.sin((t - m.crash) * 60) * 9 * Math.exp(-(t - m.crash) * 7) : 0;
    n.world.setAttribute("transform", "translate(" + f(640 + jolt) + ",360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    const night = where === "night"; alive(t, where, { morning: t >= m.dawn ? 1 : 0, dent: between(t, m.crash, m.shed) ? 1 : 0, mirror: t >= m.again ? 1 : mirror(t), go: travel(t), pier: t < m.far ? 1 : 0 });

    /* Berta */
    const b = boatAt(t); if (b.l !== boatIn) { n[b.l].insertBefore(boatNode, n[b.l].firstChild); boatIn = b.l; }
    const fb = api.life("Berta", faces.Berta, t); poseBoat({ ...fb, ...b, lookX: fb.lookX, y: b.y, rot: b.rot, mouth: between(t, m.pop, m.splash2) || between(t, at(17, 13), m.crash) ? [.8, 0, .7] : fb.mouth });
    ties.forEach((e, i) => { const order3 = [0, 1, 2][i], gone = b.tied && t >= m.pop + order3 * .16; e.style.display = b.tied && !gone ? "" : "none"; if (b.tied && !gone) e.setAttribute("transform", "translate(" + bunches[i][0] + ",-64) rotate(" + f(Math.sin(t * 1.6 + i) * 4 - b.rot) + ")"); });

    /* everybody */
    const here = []; let tool = null, carry = null, bunch = null, box = null;
    PEOPLE.forEach((w) => {
      const s = plan[w].filter((k) => k[0] <= t).pop()[1](t); show("is" + w, !!s); if (!s) return;
      const e = n["is" + w], layer = s.l === "seat" ? seat : n.floor; if (e.parentNode !== layer) { layer.appendChild(e); order = ""; }
      const p = api.life(w, faces[w], t), k = s.l === "seat" ? 1 : b.size && 1;
      Object.assign(p, { x: s.x, y: s.y, dir: s.dir, hop: s.hop || 0, step: s.step || 0, stride: s.stride || 0, lean: (s.lean || 0) + p.lean, near: s.near || N0, far: s.far || F0, hat: 0, scarf: 0, asleep: 1 });
      if (s.blow) { p.mouth = [.34, 0, 1.3]; p.smile = 0; } if (s.full) { p.mouth = [.5, 0, .9]; }
      if (w === "Ole" && s.l === "seat" && between(t, at(26, 1), at(28))) p.mouth = [.3, 0, .8];
      const out = pose[w](p); if (s.l === "floor") here.push([w, s.y]);
      if (s.tool) tool = [out.far, s]; if (s.carry) carry = out.far; if (s.bunch) bunch = out.far; if (w === "Ole" && (between(t, m.house, m.hill))) box = out.near;
    });
    const now = here.sort((p, q) => p[1] - q[1]).map((h) => h[0]).join(); if (now !== order) { here.forEach(([w]) => n.floor.appendChild(n["is" + w])); order = now; }

    /* what they hold */
    show("toolbox", !!box); if (box) put("toolbox", box[0], box[1] + 48, " scale(.95)");
    show("board", !!carry); if (carry) put("board", carry[0] + 20, carry[1], " scale(1.16)");
    show("hammer", !!tool); if (tool) { const [h, s] = tool; put("hammer", h[0], h[1], s.dir < 0 ? " scale(-1,1) rotate(" + f(20 - s.far[1]) + ")" : " rotate(" + f(lerp(74, 8, s.swing == null ? .5 : s.swing)) + ")"); }
    show("bunch", !!bunch); if (bunch) put("bunch", bunch[0], bunch[1] + 4, " rotate(" + f(Math.sin(t * 2.2) * 4) + ")");

    /* the duck */
    const d = ducks.filter((k) => k[0] <= t).pop()[1](t), fd = api.life("Ente", faces.Ente, t), dl = d.l || "drake"; if (dl !== duckIn) { n[dl].appendChild(duckNode); duckIn = dl; }
    if (between(t, at(30, 7), m.dawn) || t >= m.again) fd.mouth = [.35 + .1 * Math.sin(t * 2), 0, .5]; if (between(t, m.pop, m.pop + 1)) fd.mouth = [.9, 0, .5];
    const shownCount = count1(t); poseDuck({ ...fd, ...d, count: shownCount == null ? d.count : shownCount, lookX: fd.lookX }); show("drakeRing", !!d.ring); if (d.ring) put("drakeRing", d.x, d.y - 4, " scale(" + f(d.size + .05 * Math.sin(t * 2)) + ")");

    /* geese, a fish */
    const gd = (t - m.geese) / 5.5, showDay = gd > 0 && gd < 1.15 && where === "shore"; show("geeseDay", showDay); if (showDay) { put("geeseDay", lerp(200, 1560, gd), lerp(60, -140, gd) + Math.sin(t * 2) * 6, " rotate(-7)"); if (!api.calm) lake.flapGeese(n.geeseDay, t); }
    const from = t >= m.again ? m.again + .6 : m.geese2, gn = (t - from) / (t >= m.again ? 9 : 8), showN = night && gn > 0 && gn < 1.1; show("geeseNight", showN); if (showN) { put("geeseNight", lerp(-260, 1560, gn), 84 + Math.sin(t * 1.4) * 8, " scale(.74)"); if (!api.calm) lake.flapGeese(n.geeseNight, t); }
    const fj = (t - at(2, 3)) / .85; show("fish", fj > 0 && fj < 1); if (fj > 0 && fj < 1) put("fish", lerp(606, 682, fj), 664 - Math.sin(fj * Math.PI) * 150, " rotate(" + f(lerp(-60, 60, fj)) + ")");
    show("mirror", night); n.mirror.setAttribute("opacity", f(night ? (t >= m.again ? .92 : .45 + .47 * mirror(t)) : 0));

    /* water, wind, wood */
    const sp = [[m.splash1, 1026, 640], [m.splash2, 830, 600]].find(([a]) => between(t, a, a + 1.3)); show("splash", !!sp && !api.calm);
    if (sp) drops.forEach((e, i) => { const a = (i / 17 - .5) * 2.4, q = t - sp[0], v = 330 + (i * 47 % 190), px = sp[1] + (i / 17 - .5) * 260 + Math.sin(a) * v * q * .8, py = sp[2] - Math.cos(a) * v * 1.5 * q + 640 * q * q; e.setAttribute("transform", "translate(" + f(px) + "," + f(py) + ") scale(" + f(1 + i % 3 * .35) + ")"); e.setAttribute("opacity", f(py > sp[2] + 26 ? 0 : 1)); });
    const wind = between(t, m.blow, m.fly + 1.6); show("gust", wind && !api.calm); if (wind) streaks.forEach((e, i) => { const q = ((t - m.blow) * .9 + i * .29) % 1; e.setAttribute("transform", "translate(" + f(lerp(400, 820, q)) + "," + f(430 + i * 26 + Math.sin(i * 4) * 14 - Math.max(0, t - m.fly) * 70) + ") scale(" + f(.7 + (i % 3) * .2) + ")"); e.setAttribute("opacity", f(Math.sin(q * Math.PI))); });
    const ch = t - m.crash; show("chips", ch > 0 && ch < 1.4 && !api.calm); if (ch > 0 && ch < 1.4) chips.forEach((e, i) => { const py = 446 - (160 + i * 31 % 120) * ch * 1.6 + 620 * ch * ch; e.setAttribute("transform", "translate(" + f(2030 - (90 + i * 53 % 240) * ch) + "," + f(Math.min(py, 650 + i * 5)) + ") rotate(" + f(ch * (200 + i * 90)) + ")"); });
    pops.forEach((e, i) => { const q = (t - m.pop - i * .16) / .22, on = q > 0 && q < 1; e.style.display = on ? "" : "none"; if (on) e.setAttribute("transform", "translate(" + f(830 + bunches[i][0] * S) + "," + f(b.y - 250) + ") scale(" + f(1.4 + q * 1.8) + ")"); });

    const black = cut(t), next = flips.find((c) => c > t - .5) || 0, dark = next === m.night || next === m.far || next === m.again; show("cut", black > .01 && !dark); show("black", black > .01 && dark); n.cut.setAttribute("opacity", f(black)); n.black.setAttribute("opacity", f(black));
    const l = labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
