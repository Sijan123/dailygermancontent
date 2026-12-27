/*
 * Darf mein Baum hier durch?
 *
 * One tree, one height, one question. Whatever the neighbours hang on the tree stays there,
 * and the smallest of these things opens the door that nobody could open.
 */

import { toon, toonPuppet } from "../../engine/toons.js";
import { track } from "../../engine/timeline.js";
import * as house from "../../engine/places/tallhouse.js";

export const gaps = { 1: 2.7, 2: .8, 3: .6, 4: .8, 5: 1.3, 6: .8, 7: .7, 8: 2.8, 9: .7, 10: .6, 11: 2, 12: 1, 13: .7, 14: .5, 15: 2, 16: .7, 17: .6, 18: 3.4, 19: .9, 20: .9, 21: .7, 22: .8, 23: 1.3, 24: 1.1, 25: 2.9, 26: 1.1, 27: .8, 28: .6, 29: .9, 30: 3.2, 31: .9, 32: .9 };
export const tail = 5.5;
export const extras = [];
export const words = [
  ["der Kern, die Kerne", "seed, seeds"], ["der Topf", "pot"], ["wachsen (er wächst)", "to grow (it grows)"], ["der erste Stock, im ersten Stock", "first floor, on the first floor"], ["die Decke", "ceiling"], ["klopfen", "to knock"], ["klingeln (es klingelt)", "to ring (the bell's ringing)"],
  ["Er hat schlechte Laune.", "He's in a bad mood."], ["Darf ich hier durch?", "Can I come through here?"], ["Ja, gern!", "Yes, gladly!"]
];

const F = house.floorY, ROOF = house.ROOFY, LX = house.LANDX, TREE = house.TREE, BASE = F(0) - 56;
/* Branch: height above the pot, side, length. */
const BRANCH = [[205, -1, 120], [286, 1, 126], [656, 1, 150, "holds"], [742, -1, 130], [1136, 1, 190, "holds"], [1232, -1, 150], [1616, 1, 140, "holds"], [1712, -1, 130], [2128, -1, 130], [2196, 1, 130], [2680, 1, 0, "crown"]];
const HATS = 2, SOCKS = 4, BELLS = 6;
/* The tip just under the ceiling of floor k, and well inside floor k. */
const under = (k) => (k + 1) * 480 - 56 - 106, inside = (k) => k * 480 - 56 + 318, FULL = 2905;

const base = { blush: "#dd7f63", hat: "#999", hatDark: "#777" };
const LOOKS = {
  Mika: { ...base, size: .68, skin: "#e9b78f", hair: "#5a3420", style: "short", coat: "#e8a92f", dark: "#a8741a", lit: "#ffd879", trim: "#fff3d6", trousers: "#3f5f8c", boots: "#c4553f", hand: "#e9b78f", scarf: "#c4553f" },
  "Herr Brummer": { ...base, size: .87, skin: "#e6b593", hair: "#7d7a76", style: "short", moustache: "#8d8a86", coat: "#6a7348", dark: "#454c2c", lit: "#95a068", trim: "#d8c49a", trousers: "#54453a", boots: "#3a2a20", hand: "#e6b593", scarf: "#d9ab59" },
  "Frau Sommer": { ...base, size: .84, skin: "#b98058", hair: "#2b1a16", style: "long", fringe: false, coat: "#d9573f", dark: "#94321f", lit: "#f6907a", trim: "#ffe3a8", trousers: "#3b5a78", boots: "#f0c23c", hand: "#b98058", scarf: "#ffe3a8" },
  "Herr Klang": { ...base, size: .88, skin: "#8a5a3c", blush: "#b5573a", hair: "#1c1412", style: "short", glasses: true, coat: "#33508c", dark: "#1d3160", lit: "#6a8bcb", trim: "#e8bd5c", trousers: "#2b3040", boots: "#5b3a20", hand: "#8a5a3c", scarf: "#e8bd5c" },
  "Frau Adler": { ...base, size: .8, skin: "#f0cdb2", hair: "#d9d6d2", style: "bun", glasses: true, coat: "#8f5f94", dark: "#5f3a66", lit: "#c094c4", trim: "#f3e2c4", trousers: "#6b5a70", boots: "#5a3a3a", hand: "#f0cdb2", scarf: "#f3e2c4" }
};
const NAMES = Object.keys(LOOKS), [MIKA, BRUMMER, SOMMER, KLANG, ADLER] = NAMES;

/* ---- things ---- */

const POT = '<g transform="translate(' + TREE + "," + F(0) + ')"><ellipse cy="2" rx="72" ry="9" fill="url(#thShade)"/><path d="M-50,-62H50L38,0H-38Z" fill="url(#thPot)"/><rect x="-58" y="-74" width="116" height="22" rx="6" fill="url(#thPot)" stroke="#8a4024" stroke-width="2"/><path d="M-40,-48L-34,-10" stroke="#ffc09a" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>';
const SOIL = '<ellipse cx="' + TREE + '" cy="' + (F(0) - 73) + '" rx="50" ry="7" fill="#4a2f1f"/>';
const SEED = '<path d="M0,-13C9,-6 9,8 0,13C-9,8 -9,-6 0,-13Z" fill="#7a3f1c" stroke="#4a2410" stroke-width="2"/><path d="M-3,-5Q-5,2 -2,7" stroke="#d99a66" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
const APPLE = '<path d="M0,-18C-10,-28 -28,-22 -27,-2C-26,18 -10,26 0,20C10,26 26,18 27,-2C28,-22 10,-28 0,-18Z" fill="#d23b34"/><path d="M27,-8C16,-14 10,-4 14,2C8,8 14,16 21,14Q27,6 27,-8Z" fill="#fff3d0"/><path d="M0,-18Q0,-28 6,-34" stroke="#5b3a20" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-17,-6Q-16,-14 -8,-15" stroke="#ff9d86" stroke-width="5" fill="none" stroke-linecap="round"/>';
/* Held by its handle at 0,0; the spout is on the right. */
const CAN = '<path d="M-26,18H26L30,62H-30Z" fill="#4f8fc0" stroke="#2f5d8a" stroke-width="3" stroke-linejoin="round"/><path d="M-20,20Q-20,-6 4,-2T24,20" fill="none" stroke="#2f5d8a" stroke-width="7"/><path d="M27,50L66,14" stroke="#4f8fc0" stroke-width="10"/><path d="M58,6L76,20" stroke="#2f5d8a" stroke-width="8" stroke-linecap="round"/><path d="M-18,28L-20,54" stroke="#b9dcf2" stroke-width="5" stroke-linecap="round"/>';
const HAT = '<path d="M-56,22Q0,38 56,22Q50,8 32,8Q34,-34 18,-36Q0,-28 -18,-36Q-34,-34 -32,8Q-50,8 -56,22Z" fill="#6b4a34" stroke="#3f2a1c" stroke-width="3" stroke-linejoin="round"/><path d="M-33,-2Q0,10 33,-2L33,9Q0,21 -33,9Z" fill="#c4553f"/><path d="M30,0L48,-26Q50,-10 36,6Z" fill="#5fb0cf"/>';
const sock = (x, c, d, r) => '<g transform="translate(' + x + ',0) rotate(' + r + ')"><path d="M-10,0H12V38Q12,46 22,48Q36,52 32,62Q28,70 8,66Q-10,62 -10,44Z" fill="' + c + '" stroke="#0003" stroke-width="2"/><path d="M-10,0H12V9H-10Z" fill="' + d + '"/><path d="M-10,18H12M-10,29H12" stroke="' + d + '" stroke-width="5"/><path d="M-3,-9h7v17h-7Z" fill="#e8bd84" stroke="#8a5f3d" stroke-width="1.5"/></g>';
const SOCKSET = sock(-118, "#e8795a", "#fff3d6", -3) + sock(-66, "#4f8fc0", "#ffd95e", 2) + sock(-14, "#7a9a4a", "#fff3d6", -2);
const BELL = '<path d="M0,-12V4" stroke="#c4553f" stroke-width="5"/><circle cy="44" r="7" fill="#8a5a1c"/><path d="M-24,40C-16,32 -18,10 0,4C18,10 16,32 24,40Z" fill="#f0c23c" stroke="#9a6f24" stroke-width="3" stroke-linejoin="round"/><path d="M-9,30Q-10,18 -3,12" stroke="#fff6cf" stroke-width="5" fill="none" stroke-linecap="round"/>';
const RINGS = '<g data-s="rings" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M44,6Q58,28 44,52M66,-6Q90,28 66,64M-44,6Q-58,28 -44,52M-66,-6Q-90,28 -66,64"/></g>';
/* The mouthpiece at 0,0. */
const TRUMPET = '<path d="M0,0H84" stroke="#e8bd5c" stroke-width="7"/><path d="M80,-4Q108,-6 124,-28V28Q108,6 80,4Z" fill="#f6d27a" stroke="#9a6f24" stroke-width="3" stroke-linejoin="round"/><path d="M26,2V18Q26,26 36,26H68Q78,26 78,14V2" fill="none" stroke="#d9ab4a" stroke-width="6"/><path d="M40,-12V24M52,-12V24M64,-12V24" stroke="#fff0c0" stroke-width="6"/><path d="M-4,-6V6" stroke="#9a6f24" stroke-width="5" stroke-linecap="round"/>';
const note = (i) => '<g data-note="' + i + '"><path d="M8,10V-26L' + (i % 2 ? "24,-18" : "30,-32V4") + '" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><ellipse cy="12" rx="10" ry="7.5" fill="#fff"/>' + (i % 2 ? "" : '<ellipse cx="22" cy="6" rx="10" ry="7.500" fill="#fff"/>') + '</g>';
const CUP = '<path d="M-15,-14H15Q14,10 0,12Q-14,10 -15,-14Z" fill="#fffaf0" stroke="#c4553f" stroke-width="3"/><path d="M15,-10q13,2 -2,13" fill="none" stroke="#c4553f" stroke-width="4"/><ellipse cy="-13" rx="13" ry="3.500" fill="#5b3420"/>';
const TABLE = '<g transform="translate(330,' + ROOF + ')"><path d="M0,-104V-6M-34,0Q0,-24 34,0" stroke="#754521" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-96,-112H96Q108,-84 92,-60Q74,-78 54,-62T18,-62T-20,-62T-56,-62T-92,-60Q-108,-84 -96,-112Z" fill="#fff6e6"/><path d="M-98,-110H98" stroke="#e0c8a4" stroke-width="5"/><path d="M-20,-114L-26,-160Q0,-178 26,-160L20,-114Z" fill="#8fb0c8"/><path d="M26,-150q18,6 -2,26M-24,-146L-46,-160" stroke="#5f86a4" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(62,-124)"><path d="M-34,10H34L28,-6H-28Z" fill="#c98a4a"/><path d="M-30,-6Q0,-22 30,-6Z" fill="#efc878"/><path d="M-16,-8l8,-6M0,-8l8,-6" stroke="#c4553f" stroke-width="4" stroke-linecap="round"/></g></g>';

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
/* The month, and how far up the house the tree has come. */
const LOG = '<g data-s="log"><rect x="-150" y="-72" width="300" height="144" rx="20" fill="#fffdf8" stroke="#5f9348" stroke-width="5"/><text data-s="month" x="-34" y="12" font-size="38" text-anchor="middle" fill="#2f4a2a" ' + FONT + '></text><g transform="translate(104,0)"><path d="M-30,-50H30V52H-30Z" fill="#e6ddc8" stroke="#8a6a4a" stroke-width="4"/>' + [0, 1, 2, 3, 4].map((k) => '<rect data-s="cell' + k + '" x="-23" y="' + (33 - k * 20) + '" width="46" height="15" rx="3"/>').join("") + '</g></g>';

export function draw() {
  const at = (key, what) => '<g data-s="' + key + '">' + what + '</g>', who = (i) => at("p" + i, toon(NAMES[i], LOOKS[NAMES[i]]));
  return '<defs>' + house.PAINT + '</defs><g data-s="world">' + house.HOUSE + house.FRONTS + house.HOLES + SOIL + house.tree(BRANCH) + '<g data-s="dropping">' + at("seedling", SEED) + '</g>' + POT +
      at("bell", BELL) + at("hung", HAT) + at("socks", SOCKSET) + '<g data-s="ringing">' + RINGS + '</g><g data-s="leaves" fill="#c9a24a">' + Array.from({ length: 30 }, () => '<path d="M0,0C10,-16 30,-18 42,-4C30,10 12,12 0,0Z"/>').join("") + '</g>' + at("table", TABLE) +
      house.LANDING + who(4) + house.LEAF + who(3) + at("trumpet", TRUMPET) + '<g data-s="notes">' + [0, 1, 2, 3, 4].map(note).join("") + '</g>' + who(2) + who(1) + at("held", HAT) + at("heldSocks", SOCKSET) + at("heldBell", BELL) + who(0) + at("apple", APPLE) + at("seed", SEED) + at("can", CAN) + '<g data-s="drops" stroke="#79b4dd" stroke-width="5" stroke-linecap="round">' + '<path d="M0,0v12"/>'.repeat(8) + '</g>' +
      [0, 1, 2].map((i) => at("cup" + i, CUP)).join("") + '<g data-s="knocks" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M10,-26L22,-44M24,-6L46,-12M20,14L38,26"/></g><g data-s="label"></g></g>' + LOG + '<rect data-s="cut" width="1280" height="720" fill="#1d2a1c"/>';
}

/* The moments both the picture and the sound need. */
function marks(T) {
  const at = T.at, end = T.end;
  return {
    m0: at(2) - .35, f1: at(8) - 1.3, wide2: at(11) - .3, f2: at(12) - .35, f3: at(15) - .35, land1: at(20) - .35, m1: at(23) - .35, climb: at(24) - .2, land2: at(25) - 1.4, f4: at(29) - .35, wide3: at(30) - 1.1, roof: at(31) - .35, last: at(32) - .3,
    grow1: at(10, 3), grow2: at(14), grow3: at(17, 1), grow4: at(29, 5), hang1: end(10) + .2, hang2: end(14) + .15, hang3: at(17, 9),
    tune: at(17, 2), shakes: [0, .62, 1.24, 1.86].map((d) => at(23, 9) + d), ring: at(24, 3), knocks: [at(22, 1), at(22, 3), end(22) - .2]
  };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T);
  return {
    beds: [["birds", 0, m.m0, .1], ["hum", m.m0, m.f1, .08], ["birds", m.m0, m.f1, .05], ["clock", m.f1, m.wide2, .22], ["birds", m.wide2, m.f2, .12], ["washer", m.f2, m.f3, .16], ["hum", m.f3, m.land1, .07], ["wind", at(18, 3), m.land1, .12], ["wind", m.land1, m.m1, .1], ["hum", m.m1, m.land2, .07], ["wind", m.land2, at(26), .08], ["hum", m.f4, at(29, 9), .06], ["birds", at(29, 9), T.duration, .2], ["wind", m.wide3, T.duration, .05]],
    cues: [["crunch", at(2, 8), .3], ["dot", at(2, 13), .3], ["pour", at(4, 8), .4], ["dot", at(5, 5), .35], ["grow", at(5, 9), .22], ["grow", at(6, 5), .3], ["punch", at(6, 11), .45], ["paper", at(6, 11) + .1, .3],
      ["grow", m.grow1, .45], ["grow", m.grow1 + .9, .3], ["paper", m.hang1 + .5, .3], ["grow", at(11, 5), .25], ["grow", m.grow2, .42], ["paper", m.hang2 + .5, .3], ["grow", at(15), .2], ["trumpet", m.tune, .3], ["grow", m.grow3 + 1.2, .35], ["bell", m.hang3 + 1, .3],
      ["paper", at(18, 6), .2], ["paper", at(18, 9), .2], ["grow", at(19, 4), .15], ...m.knocks.map((t) => ["knock", t, .5]), ...m.shakes.map((t) => ["grass", t, .4]), ...m.shakes.map((t) => ["grow", t, .15]), ["bell", m.shakes[3] + .1, .15],
      ["bell", m.ring, .5], ["bell", m.ring + .9, .4], ["bell", m.ring + 1.8, .3], ["door", at(25, 5) - .3, .45], ["page", at(29, 2), .35], ["lever", at(29, 5), .35], ["grow", m.grow4 + .5, .45], ["grow", m.grow4 + 1.9, .3], ["clink", at(31, 6), .3], ["clink", at(31, 8), .25], ["trumpet", end(32) + .9, .16], ["bell", end(32) + 3.4, .15]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T);
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, x, y, more) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (more || ""));

  /* ---- the tree ---- */
  const height = track(0, [[at(5, 3), 34, .9], [at(5, 8), 168, 2.2], [at(6), 250, 1.2], [at(6, 5), under(0) + 4, at(6, 11) - at(6, 5) + .1], [m.grow1, inside(1), 2.2], [at(11, 3), under(1), 2.6], [m.grow2, inside(2), 2], [m.f3 - .5, under(2), 1.4], [m.grow3 + 1.1, inside(3), 2.2], [m.hang3 + 2.2, under(3), 1.2], [m.grow4, inside(4), 1.6], [m.grow4 + 1.5, FULL, 3]]);
  const health = track(1, [[at(18, 3), .3, end(18) - at(18, 3) + 1], [at(20), .2, 3], [m.grow4 + .6, 1, 2.5]]);
  const apples = track(0, [[m.wide3 + .02, .45, 0], [at(30) - .6, 1, 2.4]]), gold = track(0, [[m.wide3 + .1, .8, 0]]);
  const shakeAt = (t) => { let v = 0; for (const [s, q] of [[at(6, 11), 5], ...m.shakes.map((x) => [x, 15])]) if (t > s && t < s + .6) v += Math.sin((t - s) * 21) * q * (1 - (t - s) / .6); return api.calm ? 0 : v; };
  const holes = (h) => [1, 2, 3, 4].filter((k) => h > k * 480 - 56 - 30).length;
  const swing = (t) => { let v = Math.sin(t * 1.3) * 3; for (const s of [m.hang3 + 1, ...m.shakes, m.ring, m.ring + .9, m.ring + 1.8, end(32) + 3.4]) if (t > s) v += Math.sin((t - s) * 13) * 30 * Math.exp(-(t - s) * 1.5); return api.calm ? 0 : v; };

  /* ---- the people: where they are, then what they do ---- */
  const REST = [12, 96], RESTF = [20, 94];
  const spots = {
    [MIKA]: [[0, 470, F(0), 1], [m.f1, 470, F(1), 1], [m.wide2, 470, F(0), 1], [m.f2, 470, F(2), 1], [m.f3, 470, F(3), 1], [m.land1, LX + 712, 660, 1], [m.m1, 562, F(0), 1], [m.climb, 562, F(0), 1], [m.land2, LX + 700, 660, 1], [m.f4, 470, F(4), 1], [m.wide3, 470, F(0), 1], [m.roof, 770, ROOF, -1]],
    [BRUMMER]: [[0, 860, F(1), -1], [m.land1, LX + 540, 660, 1], [m.m1, 754, F(0), -1], [m.land2, LX + 556, 660, 1], [m.f4, 360, F(4), 1], [m.wide3, 860, F(1), -1], [m.roof, 930, ROOF, -1]],
    [SOMMER]: [[0, 905, F(2), -1], [m.m1, 456, F(0), 1], [m.land2, LX + 420, 660, 1], [m.f4, 250, F(4), 1], [m.wide3, 905, F(2), -1], [m.roof, 478, ROOF, -1]],
    [KLANG]: [[0, 875, F(3), -1], [m.m1, 866, F(0), -1], [m.land2, LX + 290, 660, 1], [m.f4, 1030, F(4), -1], [m.wide3, 875, F(3), -1], [m.roof, 1150, ROOF, -1]],
    [ADLER]: [[0, 850, F(4), -1], [m.land2, LX + 912, 660, -1], [m.f4, 800, F(4), -1], [m.roof, 190, ROOF, 1]]
  };
  const spot = (who, t) => spots[who].filter((s) => s[0] <= t).pop();
  const zero = { step: 0, lean: 0, tilt: 0, lookX: 1, lookY: 0, brow: .4, worry: 0, smile: .5, eyes: 1, near: REST, far: RESTF };
  /* { name: [first value, keys] } for what somebody does; the rest stays as in `zero`. */
  const act = (keys) => Object.fromEntries(Object.entries(zero).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const cup = [54, 30], sip = [48, -14];
  const ask = (l) => [[at(l), [84, -6], .3], [at(l, 2), [96, 6], .3], [end(l) + .3, RESTF, .4]];
  const push = (a, b) => m.shakes.flatMap((s) => [[s - .22, a, .2], [s, b, .14]]);
  const tracks = {
    [MIKA]: act({
      lean: [0, [[at(2, 6), 4, .4], [at(4), 10, .5], [end(4) + .2, 0, .4], [at(5, 4), 9, .4], [at(5, 9), -2, 1.5], [at(6, 4), -5, 1], [at(7), -8, .2], [m.f1, 0, 0], [m.land1, 3, 0], ...push(9, -4), [end(23) + .4, 0, .3], [m.land2, 0, 0], [m.f4, -3, 0], [m.roof, 0, 0]]],
      tilt: [0, [[at(2, 6), 6, .3], [at(3), -8, .3], [at(4, 3), 8, .3], [at(5), 6, .3], [at(5, 9), -5, 1.6], [at(6, 5), -14, 1.2], [at(7), -16, .2], [at(7, 2), -8, .3], [m.f1, -7, 0], [m.wide2, -6, 0], [m.f2, -7, 0], [end(14), 4, .4], [m.f3, -7, 0], [at(17, 3), 6, .4], [at(18), -10, .6], [at(19), -6, .3], [at(19, 3), -14, .4], [m.land1, -5, 0], [at(22, 6), 7, .4], [m.m1, 0, 0], [m.land2, -7, 0], [at(28), -4, .3], [m.f4, -15, 0], [m.wide3, -5, 0], [m.roof, -5, 0]]],
      lookY: [0, [[at(2, 6), .6, .3], [at(3), .2, .3], [at(4), .8, .3], [at(5, 9), .2, 1.2], [at(6, 5), -1, 1], [at(7, 2), -.8, .2], [m.f1, -.4, 0], [m.f2, -.4, 0], [m.f3, -.4, 0], [at(18), -.2, .4], [at(19, 3), -1, .3], [m.land1, 0, 0], [m.m1, 0, 0], [m.land2, -.3, 0], [m.f4, -1, 0], [m.wide3, 0, 0]]],
      brow: [.4, [[at(2, 11), 1.6, .3], [at(3), 1.1, .3], [at(5, 5), 1.6, .3], [at(6, 10), 1.9, .2], [at(7), 1.9, .1], [m.f1, .9, 0], [at(10, 3), 1.6, .3], [at(18), .9, .4], [m.land1, .8, 0], [at(23), 1.6, .2], [m.land2, .8, 0], [at(25, 4), 1.8, .3], [m.f4, 1.8, 0], [m.wide3, 1, 0]]],
      worry: [0, [[at(7), .7, .1], [m.f1, .3, 0], [at(10, 3), 0, .3], [at(18, 3), 1, .4], [at(19), .8, .3], [at(22, 6), 1, .3], [m.m1, 0, 0]]],
      smile: [.6, [[at(2, 11), 1, .3], [at(6, 10), .1, .2], [at(7), -.4, .1], [m.f1, .5, 0], [at(10, 3), 1.1, .3], [m.f2, .7, 0], [at(14), 1.1, .3], [at(18, 3), -.8, .4], [m.land1, -.1, 0], [at(22, 6), -.7, .3], [at(23, 2), 1, .2], [m.land2, .1, 0], [at(26), .9, .4], [m.f4, 1.2, 0]]],
      eyes: [1, [[at(7), 1.25, .1], [m.f1, 1, 0], [end(32) + 1, .9, .3]]],
      near: [REST, [[at(2), [52, 10], .4], [at(2, 11), [58, 26], .3], [at(3, 2), [40, 40], .4], [at(4), REST, .4], [at(7), [46, 20], .15], [m.f1, REST, 0], [at(18, 4), [44, 24], .4], [at(19), REST, .3], [m.land1, REST, 0], [m.m1, [92, 14], 0], ...push([96, 14], [70, 18]), [m.land2, REST, 0], [m.f4, [50, 30], 0], [m.wide3, REST, 0]]],
      far: [RESTF, [[at(2), [76, -18], .4], [at(2, 11), [82, -24], .3], [at(4), [100, 10], .5], [at(4, 6), [88, -10], .4], [end(4) + .1, RESTF, .5], [at(5, 5), [84, -10], .4], [at(5, 9), RESTF, .6], [at(6, 6), [70, -50], .8], [at(7), [78, -74], .15], [m.f1, RESTF, 0], ...ask(9), [m.f2, RESTF, 0], ...ask(13), [m.f3, RESTF, 0], ...ask(16), [at(19), [78, -20], .3], [at(19, 3), [54, -86], .3], [m.land1, RESTF, 0],
        [m.knocks[0] - .5, [84, -46], .35], ...m.knocks.flatMap((k) => [[k - .12, [104, -42], .1], [k + .06, [84, -46], .1], [k + .1, [104, -42], .09], [k + .28, [84, -46], .12]]), [end(22) + .3, RESTF, .4], [m.m1, [98, -4], 0], [at(23, 1), [50, -84], .2], [at(23, 4), [98, -4], .3], ...push([102, -4], [80, 2]), [m.land2, RESTF, 0], ...ask(27), [m.f4, [62, -70], 0], [m.wide3, RESTF, 0], [m.roof, [76, -8], 0], [end(32) + .6, [40, -92], .4]]]
    }),
    [BRUMMER]: act({
      lean: [0, [[at(10), 4, .2], [at(10, 3), -4, .3], [m.hang1, 5, .4], [m.hang1 + .8, 0, .4], [m.land1, 0, 0], [at(21), 5, .3], [at(21, 5), 0, .4], [m.m1, 6, 0], ...push(9, -5), [m.land2, 2, 0]]],
      tilt: [6, [[at(10), -5, .2], [at(10, 1), 4, .3], [at(10, 3), -8, .4], [at(10, 9), 5, .3], [m.hang1, -4, .3], [m.land1, 0, 0], [at(21, 4), 8, .3], [at(21, 9), -5, .3], [m.m1, 0, 0], [m.land2, -4, 0], [m.f4, -14, 0], [m.wide3, 4, 0]]],
      lookY: [.3, [[at(10), 0, .2], [m.grow1, .4, .3], [m.grow1 + .8, -.7, .8], [m.hang1, -.2, .3], [m.land1, .3, 0], [m.f4, -1, 0], [m.wide3, 0, 0]]],
      brow: [-.6, [[at(10), 1.2, .15], [at(10, 1), -.4, .3], [m.grow1 + .7, 1.4, .3], [m.hang1 + .6, .4, .4], [m.land1, .8, 0], [m.m1, .4, 0], [m.f4, 1.6, 0], [m.wide3, .7, 0]]],
      worry: [-.8, [[at(10), 0, .15], [at(10, 1), -.8, .3], [m.hang1 + .6, 0, .5], [at(21), .5, .3], [m.m1, 0, 0]]],
      smile: [-.7, [[at(10, 3), -.2, .4], [m.hang1 + .6, .8, .5], [m.land1, 0, 0], [m.m1, .3, 0], [m.land2, .2, 0], [at(26), .8, .4], [m.f4, 1, 0]]],
      eyes: [.8, [[at(10), 1.25, .15], [at(10, 1), .85, .3], [m.grow1 + .7, 1.2, .3], [m.hang1 + .8, 1, .3]]],
      near: [REST, [[at(10, 1), [44, 60], .3], [at(10, 4), REST, .4], [m.m1, [98, 10], 0], ...push([102, 10], [76, 16]), [m.land2, REST, 0], [m.roof, REST, 0]]],
      far: [RESTF, [[at(10), [92, 0], .3], [at(10, 2), [70, 40], .3], [at(10, 8), [60, 14], .4], [m.hang1, [82, -46], .45], [m.hang1 + .7, RESTF, .5], [m.land1, RESTF, 0], [at(21), [92, -14], .35], [at(21, 4), RESTF, .5], [m.m1, [100, -8], 0], ...push([104, -8], [80, 0]), [m.land2, RESTF, 0], [m.f4, [60, -60], 0], [m.wide3, RESTF, 0], [m.roof, cup, 0], [at(31, 6), sip, .5], [end(31), cup, .5], [end(32) + 2.4, sip, .5], [end(32) + 3.6, cup, .5]]]
    }),
    [SOMMER]: act({
      lean: [0, [[at(14), 4, .3], [at(14, 3), 0, .3], [m.hang2, 5, .4], [m.hang2 + .8, 0, .4], [m.m1, 5, 0], ...push(9, -4), [m.land2, 2, 0]]],
      tilt: [0, [[m.f2, 4, 0], [at(14), -7, .2], [at(14, 3), 6, .3], [at(14, 6), -4, .3], [m.hang2, -5, .3], [m.f4, -14, 0], [m.wide3, 3, 0]]],
      lookY: [0, [[at(14, 1), -.4, .5], [m.hang2 + .8, 0, .4], [m.f4, -1, 0], [m.wide3, 0, 0]]],
      brow: [.6, [[at(13, 2), 1.7, .3], [at(14), 1.2, .3], [m.f4, 1.7, 0], [m.wide3, .8, 0]]],
      smile: [.3, [[m.f2, .5, 0], [at(14), 1.2, .2], [m.wide3, 1, 0]]],
      near: [REST, [[at(14), [52, 34], .3], [at(14, 3), REST, .4], [m.m1, [92, -8], 0], ...push([98, -8], [76, 0]), [m.land2, REST, 0]]],
      far: [RESTF, [[at(14), [92, -10], .25], [at(14, 4), [66, 16], .4], [m.hang2, [92, -40], .45], [m.hang2 + .7, RESTF, .5], [m.m1, [98, -20], 0], ...push([102, -20], [80, -10]), [m.land2, RESTF, 0], [m.f4, [60, -66], 0], [m.wide3, RESTF, 0], [m.roof, cup, 0], [at(31, 8), sip, .5], [end(31) + .5, cup, .5], [end(32) + 1.4, sip, .5], [end(32) + 2.8, cup, .5]]]
    }),
    [KLANG]: act({
      lean: [0, [[m.tune - .1, -7, .3], [m.tune + 1.2, -3, .3], [m.tune + 1.7, -9, .3], [m.tune + 2.6, 0, .4], [m.hang3, 6, .4], [m.hang3 + 1.2, 0, .4], [at(18, 4), 2, .3], [m.m1, 6, 0], ...push(9, -4), [m.land2, 2, 0], [end(32) + .8, -7, .3], [end(32) + 3.2, 0, .4]]],
      tilt: [0, [[m.f3, 5, 0], [at(17), -4, .2], [m.tune + 2.6, 0, .4], [at(18, 3), -9, .5], [m.f4, -14, 0], [m.wide3, 0, 0]]],
      lookY: [0, [[m.tune + 1.4, -.5, .4], [at(18, 4), .3, .4], [m.f4, -1, 0], [m.wide3, 0, 0]]],
      brow: [.5, [[at(16, 2), 1.5, .3], [m.tune, 1.2, .3], [m.f4, 1.7, 0], [m.wide3, .8, 0]]],
      worry: [0, [[at(18, 4), .8, .4], [m.m1, 0, 0]]],
      smile: [.4, [[at(17), .7, .2], [m.tune + 2.6, 1.1, .3], [at(18, 4), -.5, .4], [m.m1, .5, 0], [m.f4, 1.1, 0]]],
      eyes: [1, [[m.tune, .5, .3], [m.tune + 2.5, 1, .3], [end(32) + .9, .5, .3], [end(32) + 3.2, 1, .3]]],
      near: [REST, [[at(17), [88, -18], .35], [m.tune + 2.5, REST, .4], [m.m1, [92, -8], 0], ...push([98, -8], [76, 0]), [m.land2, REST, 0], [end(32) + .3, [88, -18], .4], [end(32) + 3.3, REST, .4]]],
      far: [[30, 90], [[at(17), [66, -28], .35], [m.tune + 2.5, [60, 60], .4], [m.hang3, [84, -46], .5], [m.hang3 + 1.1, [30, 90], .5], [m.m1, [98, -20], 0], ...push([102, -20], [80, -10]), [m.land2, RESTF, 0], [m.f4, [60, -66], 0], [m.wide3, [30, 90], 0], [end(32) + .3, [66, -28], .4], [end(32) + 3.3, [30, 90], .4]]]
    }),
    [ADLER]: act({
      lean: [5, [[m.ring + 1.4, 0, .4], [m.land2, 4, 0], [at(26, 4), 0, .4], [at(28), 5, .3], [m.f4, 0, 0]]],
      tilt: [9, [[m.ring + 1.3, -7, .25], [m.land2, 5, 0], [at(26), -5, .3], [at(26, 5), 6, .3], [at(28), -6, .3], [at(28, 2), 5, .3], [m.f4, -6, 0], [m.grow4, -14, .8], [m.roof, 0, 0]]],
      lookY: [.5, [[m.ring + 1.3, 0, .2], [m.land2, .1, 0], [m.f4, -.6, 0], [m.grow4, -1, .6], [m.roof, 0, 0]]],
      brow: [.2, [[m.ring + 1.3, 1.9, .2], [m.land2, 1.6, 0], [at(26, 5), 1, .4], [at(28), 1.5, .3], [m.grow4, 1.9, .3], [m.roof, .9, 0]]],
      worry: [.6, [[m.ring + 1.3, 0, .2], [at(26, 5), .5, .3], [at(27), 0, .4]]],
      smile: [-.3, [[m.ring + 1.3, .3, .3], [at(26, 5), .2, .3], [at(27), .8, .5], [at(28), 1.2, .3], [m.f4, 1.2, 0]]],
      eyes: [.55, [[m.ring + 1.3, 1.25, .15], [m.land2, 1.1, 0], [at(28), 1, .3]]],
      near: [REST, [[at(28), [54, 34], .3], [at(28, 5), REST, .4], [m.f4, REST, 0]]],
      far: [RESTF, [[at(26), [56, -30], .3], [at(26, 5), RESTF, .4], [at(28), [90, 0], .3], [at(28, 5), [96, 26], .4], [m.f4, RESTF, 0], [at(29, 2), [44, -90], .4], [at(29, 6), [52, -60], .4], [m.roof, cup, 0], [at(31, 5), sip, .5], [at(31, 8), cup, .5], [end(32) + .8, sip, .5], [end(32) + 2, cup, .5]]]
    })
  };

  /* ---- the camera ---- */
  const room = (k, x = 640, z = 1.62) => [x, F(k) - 188 - (1.62 - z) * 40, z];
  const WIDE = [640, -560, .285], all = [640, -800, .232];
  const camera = track(WIDE, [
    [.2, [640, -540, .33], at(1, 6) - .2], [at(1, 7) - .3, [640, -620, .29], 1.6], [m.m0, room(0, 520, 1.5), 0], [at(2, 9), [500, F(0) - 175, 2.3], 1.2], [at(3, 1), [530, F(0) - 180, 1.9], .8], [at(4) - .1, [580, F(0) - 145, 1.6], .8], [end(4), [600, F(0) - 150, 2.1], .9], [at(5, 8), room(0, 600, 1.6), 1.4], [at(7) - .1, [560, F(0) - 230, 1.75], .5],
    [m.f1, room(1, 700, 1.5), 0], [at(8, 6), [830, F(1) - 190, 1.95], 1.2], [at(9) - .2, room(1, 640, 1.6), .5], [at(10) - .2, room(1, 740, 1.7), .5], [m.grow1, room(1, 690, 1.5), .8], [m.hang1 - .1, [760, F(1) - 200, 1.9], .7],
    [m.wide2, [640, -350, .42], 0], [m.wide2 + .1, [640, -420, .36], 4.5], [m.f2, room(2, 690, 1.5), 0], [at(14) - .15, room(2, 750, 1.65), .5], [m.hang2, [760, F(2) - 200, 1.75], .7], [m.hang2 + 1, room(2, 700, 1.45), .8],
    [m.f3, room(3, 700, 1.5), 0], [at(16) - .2, room(3, 640, 1.6), .5], [at(17) - .15, room(3, 740, 1.6), .5], [m.hang3 - .1, [760, F(3) - 200, 1.85], .8], [end(17) + 1.4, room(3, 650, 1.55), 1], [at(18, 8), room(3, 640, 1.32), 2], [at(19) - .2, [540, F(3) - 210, 1.85], .5],
    [m.land1, [LX + 700, 420, 1.35], 0], [at(20, 6), [LX + 850, 420, 1.6], 1.6], [at(21) - .2, [LX + 640, 430, 1.55], .5], [at(22) - .2, [LX + 790, 450, 1.75], .5], [end(22) - .3, [LX + 740, 430, 1.4], 1.2],
    [m.m1, room(0, 640, 1.45), 0], [at(23, 7), room(0, 650, 1.7), 1], [m.climb, room(0, 660, 1.45), 0], [m.climb + .1, [700, F(3) - 190, 1.35], m.ring - m.climb + .2], [m.ring + .85, [760, F(4) - 190, 1.5], 1.5],
    [m.land2, [LX + 680, 410, 1.2], 0], [at(25, 4), [LX + 850, 430, 1.75], 1.8], [at(27) - .2, [LX + 780, 440, 1.65], .5], [at(28) - .2, [LX + 850, 430, 1.75], .5], [at(28, 7), [LX + 660, 420, 1.25], 1.4],
    [m.f4, room(4, 660, 1.22), 0], [m.grow4 + .8, [640, F(4) - 330, 1.05], 1.2], [m.grow4 + 1.9, [640, ROOF - 190, .95], 2.2], [m.wide3, room(0, 640, 1.1), 0], [m.wide3 + .3, [640, ROOF + 60, .95], T.end(30) - m.wide3 + .1],
    [m.roof, [640, ROOF - 180, 1.12], 0], [at(31, 7), [600, ROOF - 170, 1.25], 1.6], [m.last, [600, ROOF - 170, 1.2], 0], [at(32, 1), all, at(32, 9) - at(32, 1)], [end(32) + 1.1, [620, ROOF - 190, 1.02], 2]
  ]);
  const cuts = [m.m0, m.f1, m.wide2, m.f2, m.f3, m.land1, m.m1, m.land2, m.f4, m.wide3, m.roof];
  const cut = track(0, cuts.flatMap((c) => [[c - .18, 1, .16], [c + .02, 0, .28]]));
  const door = track(0, [[at(25, 5) - .2, 1, 1.5]]), curtains = track(0, [[at(29, 2), 1, .3]]), sky = track(0, [[at(29, 5) - .1, 1, .9]]);
  const card = track(0, [[at(5) - .1, 1, .3], [at(7) - .3, 0, .3], [at(11, 4), 1, .3], [m.f2 - .1, 1, 0], [at(13) - .2, 0, .3], [at(15), 1, .3], [at(16) - .2, 0, .3], [at(18), 1, .3], [at(19) - .3, 0, .3], [at(30), 1, .3], [end(30), 0, .3]]);
  const months = [[0, "Januar"], [at(5, 6), "Februar"], [at(6), "März"], [at(11), "März"], [at(12), "April"], [at(15), "Mai"], [at(18), "Juni"], [at(29), "Herbst"]];
  const labels = [
    { at: at(2, 13), text: "der Kern", x: 0, y: 0, up: false, until: 1.5, on: "seed" },
    { at: at(4, 5), text: "der Topf", x: 640, y: F(0) - 10, up: false, until: 1.4 },
    { at: at(6, 10), text: "die Decke", x: 760, y: F(0) - 404, up: false, until: 1.4 },
    { at: m.hang2 + 1, text: "die Socken", x: 760, y: F(2) - 140, up: false, until: 1.3 },
    { at: at(17, 11) + .3, text: "die Glocke", x: 790, y: F(3) - 178, up: false, until: 1.4 }
  ];

  const poses = NAMES.map((w) => toonPuppet(svg, w, LOOKS[w])), alive = house.alive(n, api.calm), tree = house.treePuppet(svg, BRANCH, BASE);
  const fallen = [...n.leaves.children], notes = [...n.notes.children], drops = [...n.drops.children];

  return function render(t) {
    const h = height(t);
    const sick = Math.max(0, Math.min(1, (.95 - health(t)) * 2)), harvest = t >= m.wide3 ? 1 : 0;
    alive(t, { winter: t < at(6) ? 1 : Math.max(0, 1 - (t - at(6)) / 3), autumn: harvest, curtains: curtains(t), sky: sky(t), door: door(t), holes: holes(h) });
    tree.pose({ h, health: health(t), apples: apples(t), shake: shakeAt(t), gold: gold(t) });

    const [cx, cy, z] = camera(t), quiet = api.calm ? cuts.concat(0).filter((c) => c <= t).pop() : 0;
    const [ax, ay, az] = api.calm ? camera(quiet + .01) : [cx, cy, z], landing = ax > 2500;
    const vx = landing ? Math.max(LX - 80 + 640 / az, Math.min(LX + 1360 - 640 / az, ax)) : ax, vy = landing ? Math.max(-60 + 360 / az, Math.min(790 - 360 / az, ay)) : ay;
    n.world.setAttribute("transform", "translate(640,360) scale(" + az.toFixed(4) + ") translate(" + f(-vx) + "," + f(-vy) + ")");

    /* people */
    const hands = {}, body = {};
    NAMES.forEach((w, i) => {
      const [, x, y, dir] = spot(w, t), p = api.life(w, { ...tracks[w], x: () => x, y: () => y }, t);
      p.dir = dir; p.hat = 0; p.scarf = 0; p.stride = 0;
      if (between(t, m.roof, T.duration + 1) && !api.calm) p.y -= Math.max(0, Math.sin(t * 2 + i)) * 1.5;
      hands[w] = poses[i](p); body[w] = p;
    });

    /* Mika's apple, the seed, the can */
    const mh = hands[MIKA], found = at(2, 11), drop = at(4, 3), poured = [at(4, 6) + .2, end(4) + .1];
    show("apple", between(t, m.m0, at(3, 2)) || t >= m.roof); if (t >= m.roof) put("apple", mh.far[0] - 10, mh.far[1] - 16, " scale(.8)"); else put("apple", mh.near[0] + 12, mh.near[1] - 14, " scale(.78)");
    const sx = mh.far[0] + 12, sy = mh.far[1] - 14, dp = Math.max(0, Math.min(1, (t - drop) / .4));
    show("seed", between(t, found, drop)); put("seed", sx, sy, " rotate(20) scale(1.05)");
    show("dropping", between(t, drop, drop + .4)); put("seedling", sx + (TREE - sx) * dp, sy + (F(0) - 74 - sy) * dp * dp, " rotate(" + f(dp * 260) + ")");
    const water = between(t, at(4, 5), end(4) + .35), pouring = between(t, poured[0], poured[1]);
    show("can", water); put("can", mh.far[0] + 4, mh.far[1] - 4, " rotate(" + (pouring ? 24 : 4) + ") scale(.72)");
    show("drops", pouring); drops.forEach((e, i) => { const q = (t * 2.2 + i / 8) % 1; e.setAttribute("transform", "translate(" + f(mh.far[0] + 50 + q * 12 + (i % 3) * 5) + "," + f(mh.far[1] + 34 + q * 54) + ")"); });

    /* what the neighbours hang on the tree, first in their hands */
    const hang = (free, hung, w, from, at0, i, dx, dy, size, turn = 0) => {
      const held = between(t, from, at0 + .5), done = t >= at0 + .5, [bx, by] = tree.spot(i), hd = hands[w].far;
      show(free, held); put(free, hd[0] - 4, hd[1] + dy * .4, " scale(" + size + ")");
      show(hung, done); const p = Math.max(0, Math.min(1, (t - at0 - .5) / .25)); put(hung, hd[0] - 4 + (bx + dx - hd[0] + 4) * p, hd[1] + dy * .4 + (by + dy - hd[1] - dy * .4) * p, " rotate(" + f(turn) + ") scale(" + size + ")");
    };
    hang("held", "hung", BRUMMER, at(10, 7), m.hang1, HATS, -12, 4, .82, shakeAt(t) * .8);
    hang("heldSocks", "socks", SOMMER, at(14, 5), m.hang2, SOCKS, -2, 8, .85, shakeAt(t) * .5);
    hang("heldBell", "bell", KLANG, m.hang3 - .5, m.hang3, BELLS, -14, 12, 1, swing(t));
    const rung = [m.ring, m.ring + .9, m.ring + 1.8].map((s) => (t - s) / .8).find((q) => q > 0 && q < 1);
    show("ringing", rung != null); if (rung != null) { const [bx, by] = tree.spot(BELLS); put("ringing", bx - 14, by + 12, " scale(" + f(.8 + rung * .9) + ")"); n.ringing.setAttribute("opacity", f(1 - rung)); }

    /* the trumpet: at his mouth or in his hand */
    const k = body[KLANG], kh = hands[KLANG], s = LOOKS[KLANG].size, blowing = [[at(17) + .25, m.tune + 2.5], [end(32) + .6, end(32) + 3.4]].some(([a, b]) => between(t, a, b));
    show("trumpet", t < m.hang3 - .5 || between(t, m.wide3, T.duration + 1)); const lean = k.lean * Math.PI / 180;
    if (blowing) put("trumpet", k.x + k.dir * s * (44 + Math.sin(lean) * 150), k.y + s * (-243 + Math.sin(lean) * 40), " scale(" + k.dir * .82 + ",.82) rotate(" + f(k.lean - 4) + ")"); else put("trumpet", kh.far[0] - k.dir * 34, kh.far[1] + 16, " scale(" + k.dir * .82 + ",.82) rotate(14)");
    const plays = [m.tune, end(32) + .9].find((a) => between(t, a, a + 2.9)); show("notes", plays != null && !api.calm);
    if (plays != null) notes.forEach((e, i) => { const q = (t - plays - i * .4) / 1.4; e.style.display = q > 0 && q < 1 ? "" : "none"; e.setAttribute("transform", "translate(" + f(k.x - 150 - q * 60 - (i % 3) * 26) + "," + f(k.y - 226 - q * 90 + Math.sin(q * 6 + i) * 10) + ")"); e.setAttribute("opacity", f(Math.sin(Math.max(0, Math.min(1, q)) * Math.PI))); });

    /* falling leaves, in the third-floor flat */
    show("leaves", between(t, at(18, 3), m.f4)); fallen.forEach((e, i) => {
      const q = (t - at(18, 3) - i * .17) / 2.1, x0 = TREE - 130 + (i * 97) % 290, y0 = F(3) - 300 + (i * 53) % 70, y1 = F(3) - 4 + (i % 4) * 4; e.style.display = q > 0 ? "" : "none"; const p = Math.min(1, q);
      e.setAttribute("transform", "translate(" + f(x0 + Math.sin(p * 9 + i) * 26 + (i % 5 - 2) * 22 * p) + "," + f(y0 + (y1 - y0) * p) + ") rotate(" + f(p < 1 ? Math.sin(p * 11 + i) * 70 : i * 40 % 30 - 15) + ") scale(.9)");
    });

    /* knocking; coffee */
    const kn = m.knocks.flatMap((a) => [a, a + .2]).map((a) => (t - a) / .18).find((q) => q > 0 && q < 1); show("knocks", kn != null); if (kn != null) { put("knocks", LX + 806, 505, " scale(" + f(.7 + kn * .5) + ")"); n.knocks.setAttribute("opacity", f(1 - kn * .6)); }
    show("table", t >= m.roof); [BRUMMER, SOMMER, ADLER].forEach((w, i) => { show("cup" + i, t >= m.roof); put("cup" + i, hands[w].far[0] + body[w].dir * 14, hands[w].far[1] - 6, " scale(" + body[w].dir + ",1)"); });

    /* laid over the picture */
    const c = card(t); show("log", c > .01); n.log.setAttribute("opacity", f(c)); put("log", 176, 96, " scale(" + f(.9 + .1 * c) + ")");
    const month = months.filter((q) => q[0] <= t).pop()[1]; if (n.month.textContent !== month) n.month.textContent = month;
    for (let i = 0; i < 5; i++) n["cell" + i].setAttribute("fill", h > i * 480 + 30 ? (sick > .3 ? "#c9a24a" : "#6faa4e") : "#fffdf8");
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));
    const label = labels.find((l) => between(t, l.at, l.at + l.until));
    n.label.innerHTML = label ? api.label(label.on ? { ...label, x: sx, y: sy + 18 } : label, t - label.at, az, label.until) : "";
  };
}
