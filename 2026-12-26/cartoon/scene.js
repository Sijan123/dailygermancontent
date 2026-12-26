/*
 * Das Licht auf dem Meer.
 *
 * The empty stand has been there since the second line. What blinks out at sea is the
 * lamp that is missing from it, and every night there is one blink more.
 */

import { toon, toonPuppet, whale, whalePuppet } from "../../engine/toons.js";
import { track } from "../../engine/timeline.js";
import * as place from "../../engine/places/lighthouse.js";

export const gaps = { 1: 2.7, 2: .8, 3: .9, 4: .6, 5: .7, 6: 1, 7: .8, 8: 2.8, 9: .9, 10: .6, 11: .9, 12: 1, 13: .9, 14: 2.9, 15: .8, 16: .7, 17: .8, 18: .7, 19: .9, 20: .7, 21: 3, 22: 1.1, 23: .8, 24: .9, 25: 2.9, 26: .7, 27: .9, 28: .7, 29: 1.4, 30: .9, 31: .7, 32: 1.1 };
export const tail = 5.2;
export const extras = [];
export const words = [
  ["der Leuchtturm", "lighthouse"], ["das Licht an- und ausmachen", "to turn the light on and off"], ["einmal, zweimal, dreimal", "once, twice, three times"], ["der Sturm", "storm"], ["der Felsen, die Felsen", "rock, rocks"],
  ["der Wal", "whale"], ["kaputt", "broken"], ["Wer ist denn da?", "Who's there?"], ["Schlaf gut!", "Sleep well!"]
];

const FENJA = { size: 1, skin: "#efc3a0", blush: "#dd7f63", hair: "#a8462c", style: "long", fringe: false, coat: "#e9b62f", dark: "#a5761a", lit: "#ffe07f", trim: "#f7efdc",
                trousers: "#39465e", boots: "#2f5d8a", hand: "#efc3a0", scarf: "#2f5d8a", hat: "#2f5d8a", hatDark: "#1f4166" };
const [S1, S2] = place.STAND, SY = place.STANDY;

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
/* How often the tower has blinked tonight, and how often somebody answered. */
const row = (key, y, tone) => '<g transform="translate(-104,' + y + ')">' + [0, 1, 2, 3].map((i) => '<circle cx="' + i * 62 + '" r="19" fill="none" stroke="#66749c" stroke-width="3" stroke-dasharray="5 5"/><g data-s="' + key + i + '"><circle cx="' + i * 62 + '" r="30" fill="' + tone + '" opacity=".35"/><circle cx="' + i * 62 + '" r="19" fill="' + tone + '"/></g>').join("") + '</g>';
const LOG = '<g data-s="log"><rect x="-214" y="-94" width="428" height="188" rx="20" fill="#141d3d" stroke="#ffd27c" stroke-width="4"/><text data-s="logname" y="-56" font-size="28" text-anchor="middle" fill="#fff" ' + FONT + '></text>' +
  '<g transform="translate(-166,2)"><path d="M-13,24L-8,-10H8L13,24Z" fill="#fbf6ea"/><path d="M-11,12L-10,2H10L11,12Z" fill="#d95a4c"/><path d="M-10,-10H10V-22H-10Z" fill="#ffe493"/><path d="M-13,-22Q0,-38 13,-22Z" fill="#d95a4c"/></g>' + row("mine", 0, "#ffd95e") +
  '<g data-s="unknown"><text x="-166" y="75" font-size="42" text-anchor="middle" fill="#9fdcf0" ' + FONT + '>?</text></g><g data-s="known" transform="translate(-166,62)"><path d="M-26,2C-24,-18 4,-20 14,-2C18,-2 20,-6 18,-12L27,-8L34,-14C34,-2 26,6 16,10C4,16 -26,16 -26,2Z" fill="#9fdcf0"/><circle cx="-14" cy="-2" r="3" fill="#141d3d"/></g>' + row("theirs", 60, "#9fdcf0") + '</g>';
const GLINT = '<g data-s="glint"><circle r="90" fill="url(#lhGlow)"/><circle r="11" fill="#fff"/><path d="M-26,34h52M-16,48h32M-20,62h40" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>';

export function draw() {
  return '<defs>' + place.PAINT + '</defs><g data-s="world">' + place.BASE + place.DEEP + GLINT + '<g data-s="ship">' + place.SHIP + '</g>' + place.ROCKS + place.WATER +
      '<g data-s="bed">' + place.lamp("deep", "lhPatina") + '</g><g data-s="whale">' + whale('<g data-s="mouthLamp" transform="scale(.42)">' + place.lamp("held", "lhPatina") + '</g><g data-s="mouthLantern" transform="translate(0,-66) scale(1.15)">' + place.LANTERN + '</g>') + '</g>' + place.SURF + '<ellipse data-s="under" rx="170" ry="54" fill="url(#lhGlow)"/>' + place.PLACES +
      '<g data-s="stand1">' + place.lamp("one") + '</g><g data-s="stand2">' + place.lamp("two", "lhPatina") + '</g><g data-s="falling" transform="scale(.3)">' + place.lamp("fall", "lhPatina") + '</g><g data-s="splash" fill="none" stroke="#eaf5ff" stroke-width="7" stroke-linecap="round"><path d="M-40,0Q-56,-40 -80,-52M-16,-6Q-20,-60 -34,-92M16,-6Q20,-66 36,-98M40,0Q56,-44 84,-50"/></g>' +
      '<g data-s="lanternBack">' + place.LANTERN + '</g><g data-s="old">' + place.lamp("carried", "lhPatina") + '</g><g data-s="fenja">' + toon("Fenja", FENJA) + '</g><g data-s="oldFront">' + place.lamp("hands", "lhPatina") + '</g><g data-s="lantern">' + place.LANTERN + '</g>' +
      '<g data-s="smoke" fill="#aeb8c8"><circle r="16"/><circle r="22"/><circle r="13"/></g><rect data-s="dark" x="-80" y="-60" width="1440" height="850" fill="#0a1128"/><rect data-s="memory" x="-80" y="-60" width="1440" height="850" fill="#e8b878"/>' + place.FALLING + '<g data-s="label"></g></g>' + place.EDGE + LOG +
    '<rect data-s="cut" width="1280" height="720" fill="#0a1026"/>';
}

/** Where we are, in order. */
function plan(T) {
  const at = T.at, end = T.end;
  return [[0, "sea"], [at(1, 5) - .25, "lamp"], [at(2, 6) - .15, "sea"], [at(3) - .45, "lamp"], [at(5, 5) - .1, "sea"], [at(7) - .4, "lamp"], [at(8, 7) - .15, "sea"], [at(10) - .3, "lamp"], [at(11, 7) - .15, "sea"], [at(12) - .4, "lamp"], [at(13) - .35, "sea"],
    [at(15) - .35, "lamp"], [at(17) - .4, "rocks"], [at(18) - .35, "lamp"], [at(18, 5) - .1, "stairs"], [at(19) - .45, "rocks"], [at(26) - .35, "under"], [at(26, 10) - .3, "rocks"], [at(29) - .7, "sea"], [at(30) - .45, "lamp"], [at(31, 4) - .15, "sea"]];
}
/* Every blink: the tower goes dark, the other one lights up. [start, seconds] */
function blinks(T) {
  const at = T.at;
  return {
    tower: [[at(5, 6) - .1, at(5, 8) - at(5, 6) + .15], [at(8, 4) + .15, .38], [at(8, 4) + .95, .38], [at(11, 4) + .1, .34], [at(11, 4) + .78, .34], [at(11, 4) + 1.46, .34], [at(31, 5) - .05, at(31, 7) - at(31, 5) + .15]],
    sea: [[at(6, 6), .9], [at(8, 11), .42], [at(8, 11) + .82, .42], [at(11, 8), .38], [at(11, 8) + .74, .38], [at(11, 8) + 1.48, .38], [at(21, 5), .4], [at(21, 6), .4], [at(21, 7), .4], [at(21, 8), .5], [at(31, 12), 1]]
  };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, steps = (name, from, to, every, volume) => { const l = []; for (let t = from; t < to; t += every) l.push([name, t, volume]); return l; };
  const p = plan(T), beds = [], bad = at(13, 7), good = at(24, 11), b = blinks(T);
  p.forEach(([from, where], i) => {
    const to = i + 1 < p.length ? p[i + 1][0] : T.duration, inside = where === "lamp" || where === "stairs";
    const add = (k, v, a, z) => { if (z - a > .3) beds.push([k, a, z, v]); };
    if (where === "under") return add("brook", .22, from, to);
    if (from === p[2][0]) return add("storm", .3, from, to);
    add("sea", inside ? .1 : .27, from, Math.min(to, bad)); add("storm", inside ? .16 : .33, Math.max(from, bad), Math.min(to, good)); add("sea", inside ? .1 : .27, Math.max(from, good), to);
  });
  return { beds, cues: [["lever", at(1, 12) - .12, .45], ["thunder", at(2, 9), .3], ["splash", at(2, 13) + .25, .5], ["lever", at(5, 5) - .2, .4], ...b.tower.slice(1).map(([t]) => ["lever", t - .08, .4]), ...b.sea.filter(([t]) => t < at(12) || t > at(22)).map(([t]) => ["dot", t, .32]), ...b.sea.filter(([t]) => t > at(20) && t < at(22)).map(([t]) => ["dot", t, .42]),
    ["thunder", at(13, 11) - .1, .35], ["thunder", at(14, 5), .45], ["crash", at(15, 5) - .05, .6], ["thunder", at(15, 5), .4], ["horn", at(17, 3), .35], ["paper", at(18, 1), .2], ...steps("paws", at(18, 6), end(18) + .3, .3, .4), ["door", at(19) - .4, .2], ["thunder", at(20, 7), .3], ["horn", end(20) + .4, .35],
    ["whale", at(22, 4), .45], ["splash", at(22, 5) + .1, .4], ["whale", at(23, 7), .4], ["horn", at(24, 7), .32], ["horn", end(24) + .2, .3], ["whale", at(26, 2), .3], ["clink", at(26, 14), .3], ["whale", at(27, 4), .25], ["clink", at(28, 9) + .1, .3], ["horn", at(29, 7), .16],
    ["lever", at(31, 3), .4], ["whale", at(32, 2) - .2, .28], ["whale", end(32) + 1.3, .2]] };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);
  const between = (t, a, b) => t >= a && t < b;
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, [a, b], more) => n[key].setAttribute("transform", "translate(" + f(a) + "," + f(b) + ")" + (more || ""));
  const places = plan(T), now = (t) => places.filter((p) => p[0] <= t).pop(), b = blinks(T);
  const [LAMP1, FALL, LAMP2, SEA1, LAMP3, SEA2, LAMP4, SEA3, LAMP5, SEA4, LAMP6, ROCK1, LAMP7, STAIR, ROCK2, UNDER, ROCK3, SEA5, LAMP8, SEA6] = places.slice(1).map((p) => p[0]);
  const NIGHT2 = at(8) - 1, NIGHT3 = at(11) - .4, NIGHT4 = at(14) - 1.1, CALM = at(25) - 1.1;
  const pulse = (list, t) => { let v = 0; for (const [a, d] of list) v = Math.max(v, Math.min(1, (t - a) / .06, (a + d - t) / .1)); return Math.max(0, v); };

  /* the big light, the lever that works it, the weather */
  const on = track(0, [[at(1, 12), 1, .15], [at(15, 5), 0, .05], [SEA5, 1, 0]]);
  const lever = (t) => Math.max(pulse([[at(1, 11), .5]], t), pulse(b.tower.map(([a, d]) => [a - .16, d + .12]), t));
  const storm = track(0, [[FALL, 1, 0], [LAMP2, 0, 0], [at(13, 7), 1, 2.4], [at(24, 6), .35, 5], [CALM, 0, 0]]);
  const flashes = [at(2, 9), at(13, 11) - .15, at(14, 5) - .1, at(14, 12), at(15, 5) - .06, at(18, 9), at(20, 7) - .1];
  const crash = at(15, 5);

  /* Fenja */
  const HOME = 592, take = at(18, 1), away = at(18, 6), reachOld = at(26, 10), gotOld = at(26, 13), downOld = end(26) + .1, pick = at(28, 4), give = at(28, 9);
  const PULL = [84, 28], DOWN = [84, 62], REST = [14, 96], RESTF = [22, 94];
  const pulls = b.tower.filter(([t]) => t < at(12) || t > at(30)).flatMap(([a, d]) => [[a - .16, DOWN, .1], [a + d - .06, PULL, .12]]);
  const fenja = {
    x: track(HOME, [[LAMP2, 470, 0], [at(5) - .5, HOME, .7], [LAMP3, 520, 0], [LAMP4, 520, 0], [NIGHT2, HOME, 0], [SEA2, 520, 0], [NIGHT3, HOME, .5], [LAMP5, 500, 0], [LAMP6, HOME, 0], [at(15, 5) + .05, 540, .25], [LAMP7, 540, 0], [take - .15, 462, .4], [away - .35, 700, .5], [STAIR, 470, 0], [STAIR + .05, 1130, ROCK2 - STAIR], [ROCK2, 250, 0], [ROCK2 + .05, 428, 1], [at(25), 452, .5], [downOld, 400, .4], [pick, 452, .5], [LAMP8, HOME, 0]]),
    y: track(668, [[STAIR, 0, 0], [ROCK2, 616, 0], [LAMP8, 668, 0]]),
    step: track(0, [[at(5) - .5, .7, .1], [at(5) + .1, 0, .2], [take - .15, .8, .1], [take + .2, 0, .1], [away - .35, .9, .1], [ROCK2 + .8, 0, .2], [downOld, .5, .1], [downOld + .35, 0, .1], [pick, .5, .1], [pick + .4, 0, .1], [LAMP8, 0, 0]]),
    lean: track(0, [[at(1, 9), 5, .3], [at(2), 0, .3], [at(3, 5), 4, .4], [at(4), 6, .4], [at(5) - .4, 0, .3], [at(7), 9, .3], [NIGHT2, 3, 0], [LAMP4, 6, 0], [at(10, 5), -3, .3], [NIGHT3, 3, .3], [LAMP5, 8, 0], [LAMP6, 0, 0], [crash, -13, .12], [crash + .7, 2, .5], [at(16, 2), 8, .4], [LAMP7, 0, 0], [STAIR, 9, 0], [ROCK2, 6, 0], [at(19), 10, .15], [at(20, 3), 3, .4], [at(21) - .6, 0, .3], [at(21, 1), 7, .3], [at(22, 4), -6, .2], [at(23), 2, .5], [at(24, 11), 0, .4], [at(25), 5, .3], [reachOld, 12, .4], [gotOld + .3, 2, .4], [downOld, -4, .3], [at(27), 5, .4], [pick, 6, .3], [give - .2, 12, .4], [end(28) + .2, 2, .4], [LAMP8, 5, 0]]),
    tilt: track(0, [[at(1, 6), 3, .3], [at(2), -4, .4], [LAMP2, -3, 0], [at(3, 5), 5, .5], [at(4), -5, .3], [at(4, 3), 7, .4], [at(5) - .4, 0, .3], [at(7), 8, .2], [at(7, 1), -7, .3], [NIGHT2, 0, 0], [LAMP4, 7, 0], [at(10, 5), -9, .3], [NIGHT3, 0, .3], [LAMP5, 6, 0], [at(12, 2), 9, .5], [LAMP6, -6, 0], [crash, -12, .1], [at(16), 6, .3], [at(16, 2), -4, .3], [LAMP7, 5, 0], [ROCK2, 0, 0], [at(19, 5), 6, .3], [at(20), 8, .4], [at(20, 7), 13, .4], [at(21), 2, .3], [at(22, 4), -9, .2], [at(23), 3, .4], [at(25), -5, .2], [at(25, 6), 8, .3], [at(25, 9), -5, .3], [at(27), 5, .3], [at(27, 2), 10, .4], [at(28, 1), -9, .4], [pick, 10, .3], [end(28), 5, .4], [LAMP8, 4, 0], [at(30, 3), -5, .3], [at(30, 6), 6, .3]]),
    lookX: track(1, [[at(28, 1), .2, .3], [pick, 1, .2]]),
    lookY: track(0, [[at(1, 7), .4, .2], [at(2), .1, .3], [at(4), .1, .3], [NIGHT2, .2, 0], [LAMP6, -.4, 0], [LAMP7, .5, 0], [STAIR, .7, 0], [ROCK2, .2, 0], [at(21) - .4, .6, .2], [at(22, 5), .3, .3], [at(24, 6), 0, .3], [at(25), .4, .3], [downOld, .9, .2], [at(27), .3, .2], [at(28, 1), -.8, .3], [pick, .9, .2], [give, .4, .2], [LAMP8, .1, 0]]),
    brow: track(.4, [[at(3), .1, .3], [at(4), .6, .3], [at(7), 1.8, .15], [LAMP4, .4, 0], [at(10, 5), 1.4, .3], [LAMP5, .9, 0], [LAMP6, .8, 0], [crash, 2.2, .06], [at(16, 2), 1, .4], [ROCK2, .8, 0], [at(20, 6), .6, .3], [at(22), 2.2, .15], [at(23), 1.2, .5], [at(25), 1.5, .2], [at(25, 6), 2.2, .2], [at(26), 1.2, .3], [at(27, 2), .7, .3], [at(28, 1), 1.4, .3], [at(28, 4), 1.2, .2], [LAMP8, .8, 0]]),
    worry: track(0, [[LAMP2, .3, 0], [at(4), 0, .3], [LAMP5, .5, 0], [LAMP6, .7, 0], [crash, 1, .06], [at(22, 4), .2, .3], [at(24, 11), 0, .3], [at(27, 2), .7, .4], [at(28, 3), 0, .3]]),
    smile: track(.6, [[LAMP2, .1, 0], [at(4), .8, .3], [at(7), .2, .2], [at(8, 5), .8, .2], [LAMP4, .2, 0], [NIGHT3, .7, .2], [LAMP5, .2, 0], [LAMP6, -.4, 0], [crash, -1, .06], [at(20), -.9, .4], [at(22, 5), .3, .4], [at(24, 11), 1, .4], [at(25, 6), .6, .3], [at(26, 11), 1.2, .3], [at(27, 2), .1, .3], [at(28, 4), 1, .3], [LAMP8, 1.1, 0]]),
    eyes: track(1, [[at(4, 3), .75, .3], [at(5) - .4, 1, .2], [at(7), 1.2, .15], [NIGHT2, 1, 0], [crash, 1.3, .05], [at(16, 3), 1.05, .4], [at(22), 1.3, .15], [at(23), 1.05, .4], [at(25, 6), 1.2, .15], [at(26), 1, .3], [at(30, 6), .8, .3], [at(31), 1, .2]]),
    near: track(REST, [[at(4), [60, 40], .4], [at(4, 3), REST, .5], [at(7), [44, 44], .3], [NIGHT2, REST, 0], [LAMP4, [30, 80], 0], [at(10, 5), [48, 50], .4], [NIGHT3, REST, .3], [LAMP5, REST, 0], [at(12, 1), [70, 30], .4], [LAMP6, REST, 0], [crash, [46, 16], .1], [crash + .8, [40, 40], .4], [at(16, 2), [84, 10], .3], [end(16), REST, .4], [LAMP7, REST, 0], [ROCK2, [70, 20], 0], [at(19), [40, 46], .2], [at(19, 5), [84, 36], .25], [at(20), REST, .4], [at(22), [46, 22], .3], [at(23), REST, .6], [at(24, 11), [48, 24], .3], [at(25), [70, 40], .3], [at(25, 5), [60, 30], .3], [at(25, 9), [92, 24], .3], [at(26), REST, .3], [ROCK3, [84, 36], 0], [reachOld, [98, 34], .4], [gotOld + .1, [66, 40], .4], [downOld, [58, 70], .3], [downOld + .4, REST, .3], [at(27), [44, 10], .2], [at(27, 2), [80, 34], .3], [at(28), REST, .3], [at(28, 1), [54, 2], .3], [pick, REST, .3], [LAMP8, REST, 0], [at(30, 3), [48, 8], .3], [end(30), REST, .4]]),
    far: track(RESTF, [[at(1, 6), PULL, .4], [at(1, 11), DOWN, .12], [at(1, 12) + .1, PULL, .25], [at(2) - .1, RESTF, .4], [at(4), [80, 6], .4], [end(4), RESTF, .3], [at(5, 2), PULL, .4], [LAMP3, RESTF, 0], [at(7), [100, -46], .3], [NIGHT2, PULL, 0], [SEA2, [100, -44], 0], [at(10, 5), RESTF, .4], [NIGHT3, PULL, .4], [LAMP5, RESTF, 0], [at(12), [92, -10], .4], [LAMP6, RESTF, 0], [crash, [80, -44], .1], [crash + .8, [50, -30], .4], [at(16, 2), [92, 0], .3], [LAMP7, RESTF, 0], [take - .1, [52, 6], .25], [away - .3, [74, 32], .3], [STAIR, [82, 34], 0], [ROCK2, [86, 20], 0], [at(19), [70, -76], .2], [at(19, 1), [84, -56], .25], [at(19, 3), [64, -80], .25], [at(20, 1), [82, 6], .4], [at(20, 7), [70, 40], .5], [at(21), [84, 26], .3], [at(25) + .3, [56, 88], .4], [ROCK3, [84, 34], 0], [reachOld, [100, 34], .4], [gotOld + .1, [62, 40], .4], [downOld, [50, 74], .3], [downOld + .4, RESTF, .3], [pick + .1, [58, 88], .35], [pick + .6, [78, 44], .3], [give - .3, [104, 40], .4], [end(28) + .1, [92, -20], .4], [LAMP8, RESTF, 0], [at(30), [82, -26], .3], [at(30, 2), [88, -8], .2], [at(30, 3), PULL, .4], ...pulls])
  };
  const turned = [[LAMP2, at(3, 5)], [take - .2, away - .4], [downOld - .02, at(27) - .05]];

  /* what blinks out there, before we know it */
  const spot = track([1080, 452], [[NIGHT2, [930, 474], 0], [NIGHT3, [760, 500], 0], [SEA5, [1010, 462], 0]]), near = track(.62, [[NIGHT2, .85, 0], [NIGHT3, 1.15, 0], [SEA5, .8, 0]]);
  const steady = track(0, [[at(8, 13) + 1.2, .4, .5], [NIGHT3, 0, 0], [at(12) - .3, .55, .5], [at(13, 5), 0, .5], [NIGHT4, 0, 0]]);

  const whaleX = track(900, [[at(22), 960, 0], [at(23), 770, 3], [CALM, 752, 0], [UNDER, -190, 0], [UNDER + .02, 470, at(26, 8) - UNDER], [ROCK3, 752, 0], [SEA5, 880, 0]]);
  const whaleY = track(930, [[at(22, 4), 606, 1.1], [CALM, 610, 0], [UNDER, 520, 0], [ROCK3, 610, 0], [SEA5, 930, 0], [SEA6, 611, 0]]);
  const whaleSize = track(1, [[SEA5, .36, 0]]);
  const mouth = track(0, [[at(22, 9), .45, .5], [at(23, 7), 1, .8], [CALM, .85, 0], [UNDER, 0, 0], [at(26, 7), .9, .7], [ROCK3, .85, 0], [downOld, .28, .6], [give - .7, .8, .6], [end(28) + .5, .3, .5], [SEA6, 0, 0], [at(31, 12), .9, .12], [at(31, 12) + 1, 0, .3], [at(32, 2) - .2, .7, .5], [end(32) + 2.4, 0, .8]]);
  const lampOut = track([0, 0, 0], [[reachOld + .3, [1, 0, 0], gotOld - reachOld]]);
  const ship = track([1470, 508, .74], [[ROCK1, [1380, 480, .7], 0], [ROCK1 + .02, [1210, 486, .78], at(18) - ROCK1], [ROCK2, [1300, 484, .78], 0], [ROCK2 + .02, [1190, 490, .84], at(22) - ROCK2], [at(23), [1170, 490, .84], 3], [at(24, 6), [960, 452, .56], 2.8], [at(24, 11), [280, 462, .5], 6], [SEA5, [1380, 500, .42], 0], [SEA5 + .02, [640, 500, .42], LAMP8 - SEA5 + 1]]);
  const rocksLit = track(0, [[at(22, 9), .4, .5], [at(23, 7), 1, .8], [CALM, .5, 0], [ROCK3, .5, 0], [downOld, .1, .8]]);
  const fall = track([238, 196], [[at(2, 7), [330, 238], .5], [at(2, 9), [470, 610], at(2, 13) - at(2, 9) + .3]]);

  const log = track(0, [[at(5, 5), 1, .3], [at(7) - .6, 0, .25], [NIGHT2 + 1.1, 1, .3], [at(9, 1), 0, .3], [at(11) + .1, 1, .3], [at(12) - .6, 0, .25], [at(21), 1, .3], [at(22) + .2, 0, .3], [at(31, 4), 1, .3], [at(32) - .3, 0, .3]]);
  const cut = track(0, [...places.slice(1).map((p) => p[0]), NIGHT2, NIGHT3, NIGHT4, CALM].flatMap((c) => [[c - .2, 1, .18], [c + .02, 0, .32]]));
  const dark = track(0, [[at(15, 5) + .02, .5, .15], [STAIR, .22, 0], [ROCK2, .12, 0], [CALM, 0, 0], [UNDER, 0, 0], [LAMP8, 0, 0]]);

  const camera = track([560, 400, 1.06], [
    [.1, [500, 380, 1.18], 5], [LAMP1, [660, 440, 1.35], 0], [at(1, 9), [700, 460, 1.5], 1.4], [at(2) - .2, [900, 430, 1.25], 1], [FALL, [360, 360, 1.5], 0], [at(2, 9), [440, 470, 1.35], 1.5], [LAMP2, [940, 440, 1.5], 0], [at(3, 5) - .2, [560, 420, 1.5], 1], [at(4) - .2, [560, 390, 1.95], .8], [at(5) - .3, [670, 440, 1.45], .6],
    [SEA1, [460, 360, 1.25], 0], [at(6, 3), [820, 410, 1.35], 1.2], [LAMP3, [560, 400, 1.85], 0],
    [NIGHT2, [690, 450, 1.4], 0], [SEA2, [640, 390, 1.14], 0], [at(9), [860, 440, 1.5], 2], [LAMP4, [570, 400, 1.8], 0], [NIGHT3, [690, 450, 1.45], 0], [SEA3, [600, 400, 1.18], 0], [LAMP5, [560, 390, 2.05], 0], [SEA4, [700, 440, 1.35], 0], [at(13, 7), [600, 390, 1.08], 1.6],
    [NIGHT4, [640, 400, 1.1], 0], [at(14, 8), [560, 420, 1.22], 2.6], [LAMP6, [690, 430, 1.35], 0], [crash + .3, [720, 420, 1.6], .5], [at(16) - .2, [560, 400, 1.9], .3], [ROCK1, [900, 440, 1.3], 0], [at(17, 8), [960, 470, 1.5], 1.4], [LAMP7, [520, 440, 1.5], 0],
    [STAIR, [600, 350, 1.06], 0], [STAIR + .1, [840, 440, 1.25], ROCK2 - STAIR], [ROCK2, [470, 440, 1.5], 0], [at(19, 5), [640, 440, 1.18], .8], [at(20), [480, 440, 1.6], 1.2], [at(20, 7) - .2, [1000, 440, 1.5], .7],
    [at(21) - 2.3, [640, 420, 1.1], .8], [at(21, 1), [760, 480, 1.3], 1.2], [at(22, 4), [800, 480, 1.3], .8], [at(23), [700, 460, 1.22], 1.4], [at(24) - .2, [860, 420, 1.2], 1], [at(24, 8), [640, 400, 1.05], 2.4],
    [CALM, [560, 480, 1.4], 0], [at(25, 5), [570, 446, 1.56], .9], [UNDER, [640, 400, 1.1], 0], [at(26, 6), [660, 470, 1.35], 1.4], [ROCK3, [570, 446, 1.54], 0], [at(27), [560, 440, 1.58], .6], [at(28, 5), [590, 446, 1.54], .6], [at(29) - 1.3, [600, 470, 1.35], .5],
    [SEA5, [640, 380, 1.04], 0], [LAMP8, [600, 400, 1.7], 0], [at(30, 3), [660, 420, 1.45], 1.2], [SEA6, [560, 380, 1.12], 0], [at(31, 9), [800, 420, 1.4], 1.4], [at(32) - .5, [860, 500, 2.1], 1.4], [end(32) + 1, [640, 370, 1.02], 4]
  ]);
  const labels = [
    { at: at(1, 4), text: "der Leuchtturm", x: 250, y: 548, up: false, until: 1.4 },
    { at: at(17, 11), text: "die Felsen", x: 930, y: 440, up: true, until: 1.5 },
    { at: at(18, 3), text: "die Laterne", x: 404, y: 512, up: false, until: .9 },
    { at: at(22, 7) + .1, text: "der Wal", x: 960, y: 452, up: true, until: 1.6 }
  ];

  const poseFenja = toonPuppet(svg, "Fenja", FENJA), poseWhale = whalePuppet(svg), alive = place.alive(n, api.calm);
  const lit = (key, v, cracked) => { show(key + "On", v > .02); n[key + "On"].setAttribute("opacity", f(v)); show(key + "Crack", !!cracked); };
  const within = (t, list) => list.some(([p, q]) => between(t, p, q));
  const counted = (list, t, from) => list.filter(([p]) => p >= from && p <= t).length;

  let swapped = false;

  return function render(t) {
    const [, w] = now(t), room = w === "lamp", rocks = w === "rocks", sea = w === "sea", under = w === "under", memory = between(t, at(2) - .15, LAMP2), wild = storm(t);
    const dip = pulse(b.tower, t), power = on(t) * (1 - dip), shine = pulse(b.sea, t);
    const flash = api.calm ? 0 : Math.max(0, ...flashes.map((q) => (between(t, q, q + .5) ? Math.max(1 - (t - q) / .16, .7 - Math.abs(t - q - .28) / .14) : 0)));
    alive(t, w, { storm: wild, light: power, lever: lever(t), lit: rocksLit(t), ring: !memory && t < LAMP8, flash });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z, quake = !api.calm && between(t, crash, crash + .5) ? Math.sin(t * 90) * 7 * (1 - (t - crash) / .5) : 0;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(" + f(640 + quake) + ",360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* the lamps in the room: the second stand is empty from the storm until the whale comes */
    const back = t >= LAMP8;
    show("stand1", room); put("stand1", [S1, SY]); lit("one", back ? 1 - dip : power, t >= crash && !back);
    show("stand2", room && (memory || back)); put("stand2", [S2, SY]); lit("two", back ? 0 : 1, back);
    /* after the storm the old lamp does the work, and the broken one rests beside it */
    if (back !== swapped) { swapped = back; [["stand1", back], ["stand2", !back]].forEach(([k, old]) => n[k].querySelectorAll('[fill="url(#lhBrass)"],[fill="url(#lhPatina)"]').forEach((e) => e.setAttribute("fill", old ? "url(#lhPatina)" : "url(#lhBrass)"))); }
    show("falling", w === "sea" && between(t, FALL, at(2, 13) + .3)); put("falling", fall(t), " rotate(" + f(Math.max(0, t - at(2, 7)) * 150) + ") scale(.3)"); lit("fall", 1);
    const wet = (t - at(2, 13) - .25) / .9; show("splash", sea && wet > 0 && wet < 1); put("splash", [470, 612 - wet * 26], " scale(" + f(.6 + wet * .8) + ")"); n.splash.setAttribute("opacity", f(1 - Math.max(0, Math.min(1, wet))));
    show("smoke", room && t >= crash && !back && !api.calm); [...n.smoke.children].forEach((e, i) => { const p = (t * .35 + i / 3) % 1; e.setAttribute("cx", f(S1 + 14 + Math.sin(p * 5 + i) * 20)); e.setAttribute("cy", f(SY - 160 - p * 190)); e.setAttribute("opacity", f(.3 * Math.sin(p * Math.PI))); });
    const gloom = room ? Math.max(dark(t), .38 * (1 - power) * (t < crash || back ? 1 : 0)) : sea ? .16 * (1 - power) * (t > at(1) ? 1 : .6) : dark(t);
    show("dark", gloom > .01); n.dark.setAttribute("opacity", f(gloom)); show("memory", memory); n.memory.setAttribute("opacity", ".17");

    /* a light far out, and one under the water */
    const g = Math.max(shine, steady(t)), [gx, gy] = spot(t);
    show("glint", (sea && t < SEA5 || (room && t < crash)) && g > .02 && t > SEA1); n.glint.setAttribute("opacity", f(g)); put("glint", room ? [t < at(9) ? 1010 : 720, 386] : [gx, gy + (api.calm ? 0 : Math.sin(t * 1.3) * 4)], " scale(" + f(near(t) * (room ? .8 : 1) * (.7 + .3 * g)) + ")");
    const deep = rocks && between(t, at(21), at(22, 5)) ? Math.max(shine, t > at(22) ? .5 : 0) : 0; show("under", deep > .02); n.under.setAttribute("opacity", f(deep)); put("under", [900, 646], " scale(1.5)");

    /* the ship */
    const [sx, sy, ss] = ship(t); show("ship", (rocks && t < CALM) || between(t, SEA5, LAMP8)); put("ship", [sx, sy + (api.calm ? 0 : Math.sin(t * 1.6) * (4 + wild * 10))], " scale(" + ss + ") rotate(" + f(api.calm ? 0 : Math.sin(t * 1.3) * (1 + wild * 5)) + ")");

    /* the whale */
    const swims = (rocks && t > at(22, 3)) || under || t >= SEA6; show("whale", swims);
    const open = mouth(t), wh = { x: whaleX(t), y: whaleY(t) + (api.calm ? 0 : Math.sin(t * 1.2) * (under ? 8 : 5 + wild * 6)), dir: under ? 1 : -1, size: whaleSize(t), open, light: under ? 0 : between(t, reachOld + .35, give + .3) ? 0 : 1, eyes: 1, brow: t > at(27) ? 1 : .3, wag: Math.sin(t * 1.5) * 9 };
    const beat = Math.floor(t / 3.7), bl = beat * 3.7 + 1 + (beat * 1.3) % 2; if (Math.abs(t - bl) < .09) wh.eyes = 0;
    if (between(t, end(28) + .5, SEA5)) wh.eyes = 0;
    const [mx, my] = poseWhale(wh), gone = t >= reachOld + .3, lantern = t >= give + .2;
    show("mouthLamp", !under && !gone); show("mouthLantern", lantern && !under); lit("held", 1);
    show("bed", under); put("bed", [752, 622], " rotate(-9) scale(.5)"); lit("deep", .55);

    /* Fenja */
    const p = api.life("Fenja", fenja, t), outside = rocks || w === "stairs";
    p.dir = within(t, turned) ? -1 : 1; p.stride = t * (w === "stairs" ? 11 : 9); p.scarf = 1; p.hat = outside; if (w === "stairs") p.y = place.stairY(p.x) + 4 + Math.sin(t * 1.5);
    show("fenja", (room && !(t > away + .05 && t < STAIR)) || w === "stairs" || (rocks && t >= ROCK2));
    const h = poseFenja(p);
    /* her lantern: on the sill, in her hand, on the ground, in the whale */
    const held = between(t, take + .12, at(25) + .65) || between(t, pick + .4, give + .2), ground = between(t, at(25) + .65, pick + .4), sill = room && (t < take + .12 || back);
    show("lanternBack", (sill && !back) || (rocks && ground)); put("lanternBack", rocks ? [520, 558] : [400, 386]);
    show("lantern", held && (room || w === "stairs" || rocks) && !(rocks && t < ROCK2)); put("lantern", [h.far[0] + 8 * p.dir, h.far[1] + 6]);
    /* the old lamp: from its mouth into her hands, then onto the rock */
    const [m] = lampOut(t), hx = (h.near[0] + h.far[0]) / 2 + 6 * p.dir, hy = Math.max(h.near[1], h.far[1]) + 16, carrying = rocks && gone && t < downOld + .32;
    show("oldFront", carrying); put("oldFront", [mx + (hx - mx) * m, my + (hy - my) * m], " scale(" + f(.42 + .03 * m) + ")"); lit("hands", 1);
    show("old", rocks && t >= downOld + .32); put("old", [326, 612], " scale(.45)"); lit("carried", 1);

    /* laid over the picture */
    const c = log(t); show("log", c > .01); n.log.setAttribute("opacity", f(c)); put("log", [t >= at(21) - 1 && t < at(23) ? 1034 : now(t)[1] === "lamp" ? 240 : 640, 118], " scale(" + f(.92 + .08 * c) + ")");
    const since = t >= SEA6 - 1 ? at(31) : t >= at(21) - 1 ? at(21) : t >= NIGHT3 ? NIGHT3 : t >= NIGHT2 ? NIGHT2 : 0, mine = counted(b.tower, t, since), theirs = counted(b.sea, t, since);
    for (let i = 0; i < 4; i++) { show("mine" + i, i < mine); show("theirs" + i, i < theirs); }
    show("unknown", since !== at(31)); show("known", since === at(31));
    const name = since === at(31) ? "Gute Nacht!" : since === at(21) ? "Vierte Nacht" : since === NIGHT3 ? "Dritte Nacht" : since === NIGHT2 ? "Zweite Nacht" : "Erste Nacht";
    if (n.logname.textContent !== name) n.logname.textContent = name;
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));

    const label = labels.find((l) => between(t, l.at, l.at + l.until));
    n.label.innerHTML = label ? api.label(label, t - label.at, z, label.until) : "";
  };
}
