/*
 * Wer trägt meinen Hut?
 *
 * Something flies away every day, and the card fills up. On the mountain the same things
 * stand there again, worn by nobody. At the end a scarf on a sail shows who that is.
 */

import { toon, toonPuppet } from "../../engine/toons.js";
import { track, lerp } from "../../engine/timeline.js";
import * as mill from "../../engine/places/windmill.js";

export const gaps = { 1: 2.7, 2: .7, 3: .9, 4: 1.1, 5: 1.1, 6: 1.1, 7: .7, 8: 2.9, 9: .6, 10: .4, 11: .4, 12: .7, 13: 1, 14: 1.2, 15: 1.1, 16: 3, 17: 2, 18: 1, 19: .9, 20: .8, 21: .5, 22: .6, 23: .6, 24: 3.6, 25: 1.6, 26: .9, 27: .6, 28: 1, 29: 1.1, 30: 3.2, 31: .8, 32: 1 };
export const tail = 5;
export const extras = [];
export const words = [
  ["die Mühle, die Windmühle", "mill, windmill"], ["der Flügel, die Flügel", "sail, sails (also: wing)"], ["das Mehl", "flour"], ["der Hut, der Mantel, die Stiefel", "hat, coat, boots"], ["Er trägt einen Hut.", "He's wearing a hat."], ["fehlen (es fehlt etwas)", "to be missing (something's missing)"], ["wegfliegen (es fliegt weg)", "to fly away (it flies away)"],
  ["Das geht nicht!", "That won't do!"], ["Ich möchte auch einmal …", "I'd like to … too, just once"], ["Er steht Ihnen sehr gut.", "It really suits you."]
];

const base = { hip: -76, blush: "#dd7f63", hat: "#999", hatDark: "#777" };
const BLUE = ["#3f74b0", "#264a78", "#7fb0dd", "#f3e2c4"], ORANGE = "#ee8a35", YELLOW = "#f2c02e", RED = "#d63f3a";
const LOOKS = {
  Jule: { ...base, size: .66, skin: "#f0c6a0", hair: "#c4632c", style: "tails", fringe: false, coat: "#4f9a6b", dark: "#2f6a48", lit: "#8fcf9f", trim: "#fff3d6", trousers: "#5a4a7a", boots: YELLOW, hand: "#f0c6a0", scarf: "#ffd95e" },
  Matz: { ...base, size: .88, skin: "#e3ac86", hair: "#e6e3dc", style: "short", moustache: "#f3f0ea", coat: "#efe6d2", dark: "#a89a7c", lit: "#ffffff", trim: "#c9b48e", trousers: "#5b6b86", boots: "#5b3a20", hand: "#e3ac86", scarf: "#8a7a5c" },
  "Frau Krume": { ...base, size: .84, skin: "#8f5f42", blush: "#b5573a", hair: "#241612", style: "bun", fringe: false, coat: "#e9738a", dark: "#a8405a", lit: "#ffb0be", trim: "#fff6ea", trousers: "#6b4a5a", boots: "#7a3a2a", hand: "#8f5f42", scarf: "#fff6ea" },
  "Frau Zwirn": { ...base, size: .9, skin: "#eec3a4", hair: "#4a3a5c", style: "long", glasses: true, coat: "#3f8f96", dark: "#23585e", lit: "#86cdd0", trim: "#f0c86a", trousers: "#2f3a5a", boots: "#3a2a4a", hand: "#eec3a4", scarf: "#f0c86a" },
  Wind: { ...base, size: .98, skin: "none", blush: "none", hair: "none", style: "short", coat: BLUE[0], dark: BLUE[1], lit: BLUE[2], trim: BLUE[3], trousers: "none", boots: YELLOW, hand: ORANGE, scarf: RED }
};
const NAMES = Object.keys(LOOKS), [JULE, MATZ, KRUME, ZWIRN, WIND] = NAMES;

/* ---- the five things ---- */

/* On a head: 0,0 is the middle of the brim. */
const HAT = '<path d="M-48,-2C-52,-50 -44,-78 0,-78C44,-78 52,-50 48,-2Z" fill="#8a4fa3" stroke="#54286a" stroke-width="3"/><path d="M-49,-24Q0,-12 49,-24L48,-2Q0,8 -48,-2Z" fill="#f0c33f"/><path d="M-88,-2Q-60,-14 -48,-6Q0,8 48,-6Q60,-14 88,-2Q60,20 0,20T-88,-2Z" fill="#9c60b5" stroke="#54286a" stroke-width="3" stroke-linejoin="round"/><path d="M36,-18Q60,-60 84,-70Q82,-36 46,-10Z" fill="#5fc0b0" stroke="#2f7f74" stroke-width="2.500"/><path d="M-32,-40Q-32,-62 -14,-68" fill="none" stroke="#c99adb" stroke-width="6" stroke-linecap="round"/>';
const GLOVE = '<g transform="translate(0,16) rotate(90)"><path d="M-6,-14C8,-20 32,-16 33,0C32,15 8,18 -6,14Z" fill="' + ORANGE + '" stroke="#a8541a" stroke-width="2.500"/><path d="M5,-13C8,-27 21,-26 20,-12" fill="' + ORANGE + '" stroke="#a8541a" stroke-width="2.500"/><rect x="-17" y="-16" width="14" height="32" rx="5" fill="#fff3d6" stroke="#a8541a" stroke-width="2"/></g>';
const GLOVES = '<g transform="translate(-24,0) rotate(8)">' + GLOVE + '</g><g transform="translate(24,4) scale(-1,1) rotate(12)">' + GLOVE + '</g>';
/* Its collar at 0,0. */
const COAT = '<path d="M-34,12Q-76,50 -72,112" fill="none" stroke="' + BLUE[1] + '" stroke-width="37" stroke-linecap="round"/><path d="M-34,12Q-76,50 -72,112" fill="none" stroke="' + BLUE[0] + '" stroke-width="31" stroke-linecap="round"/><path d="M34,12Q76,50 72,112" fill="none" stroke="' + BLUE[1] + '" stroke-width="37" stroke-linecap="round"/><path d="M34,12Q76,50 72,112" fill="none" stroke="' + BLUE[0] + '" stroke-width="31" stroke-linecap="round"/><path d="M-38,0C-56,36 -62,106 -62,146C-30,158 34,158 62,146C62,110 54,40 36,0C14,-8 -18,-8 -38,0Z" fill="' + BLUE[0] + '" stroke="' + BLUE[1] + '" stroke-width="3"/><path d="M-26,-2Q0,20 26,-2Q0,-12 -26,-2Z" fill="' + BLUE[1] + '"/><path d="M4,12V150" stroke="' + BLUE[1] + '" stroke-width="3"/><g fill="' + RED + '"><circle cx="16" cy="44" r="5"/><circle cx="17" cy="78" r="5"/><circle cx="17" cy="112" r="5"/></g><path d="M-62,138C-30,150 34,150 62,138V152C34,164 -30,164 -62,152Z" fill="' + BLUE[3] + '"/>';
/* Its heel at 0,0. */
const BOOT = '<path d="M-17,-34H15V-12C26,-12 34,-8 34,2H-17Z" fill="' + YELLOW + '" stroke="#a87a14" stroke-width="2.500"/><path d="M-20,-40H18V-26H-20Z" fill="#fff3d6" stroke="#a87a14" stroke-width="2"/><path d="M-18,0H35V7H-18Z" fill="#2b2320"/>';
const BOOTS = '<g transform="translate(-24,0)">' + BOOT + '</g><g transform="translate(22,4)">' + BOOT + '</g>';
/* What can be seen of the wind: two curls and a smile. */
const FACE = '<g data-face="1" fill="none" stroke-linecap="round"><g stroke="#4f6fa6" stroke-width="10"><path data-eye="1" d="M2,-4c3,-6 11,-3 9,4c-2,8 -15,8 -17,-1c-2,-11 9,-19 20,-13"/><path data-eye="1" d="M38,-4c3,-6 11,-3 9,4c-2,8 -15,8 -17,-1c-2,-11 9,-19 20,-13"/><path data-smile="1"/><path d="M-40,8C-48,-20 -30,-30 -22,-24M-36,30C-20,48 6,54 24,50" opacity=".45"/></g><g stroke="#f2faff" stroke-width="5"><path data-eye="1" d="M2,-4c3,-6 11,-3 9,4c-2,8 -15,8 -17,-1c-2,-11 9,-19 20,-13"/><path data-eye="1" d="M38,-4c3,-6 11,-3 9,4c-2,8 -15,8 -17,-1c-2,-11 9,-19 20,-13"/><path data-smile="1"/><path d="M-40,8C-48,-20 -30,-30 -22,-24M-36,30C-20,48 6,54 24,50" opacity=".45"/></g></g>';
const CURL = '<path d="M-190,0C-120,-26 -60,22 10,0S92,-52 70,-70S28,-62 44,-42"/><path d="M-230,34C-150,12 -90,54 0,32S120,8 150,26"/><path d="M-160,-34C-110,-54 -70,-20 -20,-36"/>';
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
const ICONS = [["hat", '<g transform="translate(0,18) scale(.42)">' + HAT + '</g>'], ["gloves", '<g transform="translate(0,-14) scale(.55)">' + GLOVES + '</g>'], ["coat", '<g transform="translate(0,-24) scale(.32)">' + COAT + '</g>'], ["boots", '<g transform="translate(-4,16) scale(.6)">' + BOOTS + '</g>']];
const LOG = '<g data-s="log"><rect x="-170" y="-66" width="340" height="136" rx="20" fill="#fffdf8" stroke="#3f74b0" stroke-width="5"/><text data-s="day" y="-24" font-size="34" text-anchor="middle" fill="#264a78" ' + FONT + '></text>' + ICONS.map(([k, art], i) => '<g transform="translate(' + (-120 + i * 80) + ',28)"><rect x="-34" y="-34" width="68" height="68" rx="12" fill="#eaf1f8"/><text y="12" font-size="34" text-anchor="middle" fill="#b9c9da" ' + FONT + '>?</text><g data-s="icon' + i + '"><rect x="-34" y="-34" width="68" height="68" rx="12" fill="#dcebf8"/>' + art + '</g></g>').join("") + '</g>';

export function draw() {
  const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>', who = (w) => toon(w, LOOKS[w]).replace('<g data-t="hat">', (w === WIND ? FACE : "") + '<g data-t="hat">'), peg = (x) => '<rect x="' + (x - 4) + '" y="-12" width="8" height="26" rx="2" fill="#e8bd84" stroke="#8a5f3d" stroke-width="1.500"/>';
  return '<defs>' + mill.PAINT + '</defs>' + mill.SKIES + '<g data-s="world">' + mill.BACK + '<g data-s="ribbon" fill="none" stroke-linejoin="round"><path data-r="1" stroke="#9c2824" stroke-width="27"/><path data-r="1" stroke="' + RED + '" stroke-width="22"/><path data-r="1" stroke="#fff3d6" stroke-width="22" stroke-dasharray="7 27"/></g><g data-s="knot"><circle r="13" fill="' + RED + '" stroke="#9c2824" stroke-width="3"/></g>' +
      g("coatHook", COAT) + g("lineHat", '<g transform="translate(0,14) scale(.9) rotate(180)">' + HAT + '</g>' + peg(-40) + peg(40)) + g("lineGloves", '<g transform="scale(1.15)">' + GLOVES + '</g>' + peg(-24) + peg(24)) + g("lineCoat", COAT + peg(-30) + peg(30)) + g("lineBoots", '<g transform="translate(0,52) scale(1.05)">' + BOOTS + '</g><path d="M-26,8V-4M22,12V-4" stroke="#8a5f3d" stroke-width="3"/>' + peg(-26) + peg(22)) +
      g("p1", who(MATZ)) + g("p2", who(KRUME)) + g("p3", who(ZWIRN)) + g("hatOn", HAT) + g("p4", who(WIND)) + g("windHat", HAT) + g("p0", who(JULE)) +
      g("carried", '<g transform="scale(.62)">' + mill.CAKEART + '</g>') + mill.FRONT + g("flyHat", HAT) + g("flyGloves", GLOVES) + g("flyCoat", COAT) + g("boot1", BOOT) + g("boot2", BOOT) + '<g data-s="curl" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round">' + CURL + '</g><g data-s="leaves">' + Array.from({ length: 9 }, (_, i) => '<path d="M0,0C8,-13 24,-14 34,-3C24,8 10,10 0,0Z" fill="' + ["#d9803a", "#e8b53c", "#8cb356"][i % 3] + '"/>').join("") + '</g><g data-s="notes" fill="#fff" stroke="#fff">' + '<g><path d="M8,10V-26L26,-18" fill="none" stroke-width="6"/><ellipse cy="12" rx="10" ry="7.500"/></g>'.repeat(6) + '</g><g data-s="label"></g></g>' + LOG + '<rect data-s="cut" width="1280" height="720" fill="#141c3c"/>';
}

/* The moments both the picture and the sound need. */
function marks(T) {
  const at = T.at, end = T.end;
  return {
    still: at(2, 4), hat: at(2, 9), tue: at(4) - .45, gloves: at(4, 2), wed: at(5) - .45, coat: at(5, 2), thu: at(6) - .45, boots: at(6, 4), inside: at(8) - 1.4, room: at(13) - .45, tie: at(13, 9), whistle: at(14, 4), off: at(14, 8), jump: end(15) + .15,
    way: at(16) - 1.6, top: at(16, 9), peak: at(17) - .9, sat: at(24) - 2, bake: at(24, 11) - .45, fest: at(25) - 1, comes: at(25, 1), dance: at(29) - .3, sun: at(30) - 1.4, mill: at(31) - .3, last: at(32) - .35
  };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T), night = [m.fest, m.dance];
  return {
    beds: [["birds", 0, m.inside, .11], ["mill", 0, m.still + .8, .16], ["wind", 0, m.still, .1], ["mill", m.sat, m.fest, .2], ["wind", m.sat, m.fest, .1], ["birds", m.sat, m.fest, .08], ["night", m.room, m.peak, .13], ["wind", m.off, m.peak, .17], ["wind", m.peak, m.sat, .09], ["night", m.peak, m.sat, .07], ["night", ...night, .13], ["birds", m.sun, T.duration, .15], ["mill", m.sun, T.duration, .1], ["wind", m.sun, T.duration, .08]],
    cues: [["lever", m.still + .9, .3], ["gust", m.hat - .5, .45], ["gust", m.gloves - .4, .45], ["dot", m.hat + .4, .25], ["dot", m.gloves + .4, .25], ["gust", m.coat - .4, .45], ["page", m.coat + .3, .3], ["dot", m.coat + .4, .25], ...[0, .4, .8, 1.2, 1.6, 2, 2.4].map((d, i) => ["paws", m.boots - .2 + d, .28 - i * .02]), ["dot", m.boots + .3, .25],
      ["lever", at(8, 6), .2], ["paper", at(12, 6), .25], ["paper", m.tie, .3], ["whistle", m.whistle, .3], ["gust", m.off - .2, .5], ["grass", m.jump + .2, .35], ...[0, .32, .64, .96, 1.28, 1.6, 1.92, 2.24, 2.56, 2.88, 3.2, 3.52, 3.84].map((d) => ["grass", m.way + .4 + d, .2]), ["gust", at(16, 4), .3], ["gust", m.top, .35],
      ["whistle", at(17, 1), .2], ["bell", at(18, 4), .15], ["gust", at(20) - .5, .25], ["whistle", end(23) + .2, .25], ["gust", end(23) + .5, .4], ["clink", at(24, 15), .3], ["whistle", m.comes, .22], ["snow", at(25, 6), .15], ["dot", at(28, 0) - .3, .2],
      ["jig", m.dance, .3], ["jig", m.dance + 3.63, .3], ["jig", m.dance + 7.26, .16], ["dot", at(30, 10), .3], ["whistle", at(31, 8), .2], ["gust", end(32) + .6, .3], ["whistle", end(32) + 1.4, .22]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x));
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, x, y, more) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (more || ""));
  const wy = mill.wayY, TOP = mill.TOPX, PX = TOP + 640, PY = mill.TOPY;

  /* ---- the sails: how fast, added up into an angle ---- */
  const speed = track(38, [[m.still - .2, 0, 1.6], [m.sat, 0, 0], [m.sat + .3, 190, 1.8], [m.fest, 0, 0], [m.sun, 34, 0]]), angle = [0], STEP = .05;
  for (let i = 1; i <= Math.ceil(T.duration / STEP) + 2; i++) angle.push(angle[i - 1] + speed(i * STEP) * STEP);
  const turn = (t) => { const i = Math.min(angle.length - 2, Math.floor(t / STEP)); return 24 + lerp(angle[i], angle[i + 1], t / STEP - i); };

  /* ---- where everybody is: x, y, dir; a move takes `over` seconds ---- */
  const OFF = -900, V = 662, I = 660;
  const go = {
    [JULE]: { x: [700, [[m.tue, OFF, 0], [m.thu, 560, 0], [at(6, 2), 690, .7], [m.boots + .2, 640, .5], [m.inside, 380, 0], [m.room, 700, 0], [m.jump, 760, .35], [m.way, 120, 0], [m.way + .1, 1180, at(16, 4) - m.way], [at(16, 4), 2420, m.top - at(16, 4) - .3], [m.top - .3, TOP + 250, m.peak - m.top], [m.peak, PX - 330, 0], [end(17) - 1.6, PX - 240, 1.3], [m.sat, 330, 0], [m.bake, 900, 0], [m.fest, 420, 0], [at(27) - .3, 790, .7], [at(28) - .1, 590, .7], [m.dance, 500, .6], [m.sun, 890, 0], [m.mill, 890, 0]]], y: V },
    [MATZ]: { x: [1150, [[m.tue, OFF, 0], [m.wed, 1136, 0], [m.thu, OFF, 0], [m.inside, 500, 0], [m.room, OFF, 0], [m.sat, 470, 0], [m.bake, OFF, 0], [m.fest, 300, 0], [m.dance, 250, .6], [m.sun, OFF, 0]]] },
    [KRUME]: { x: [240, [[m.wed, OFF, 0], [m.inside, 930, 0], [m.room, OFF, 0], [m.bake, 330, 0], [m.bake + .1, 500, 1.6], [m.fest, 545, 0], [m.dance, 420, .6], [m.sun, OFF, 0]]] },
    [ZWIRN]: { x: [470, [[m.tue, OFF, 0], [m.inside, 1100, 0], [m.room, OFF, 0], [m.fest, 700, 0], [at(28) + .2, 790, .5], [m.dance, 690, .5], [m.sun, OFF, 0]]] },
    [WIND]: { x: [OFF, [[m.peak, PX, 0], [m.sat, OFF, 0], [m.fest, 1420, 0], [m.comes, 990, 3.2], [m.dance, 870, .6], [m.sun, OFF, 0]]] }
  };
  const X = Object.fromEntries(NAMES.map((w) => [w, track(...go[w].x)]));
  const dirs = {
    [JULE]: [[0, -1], [at(2), 1], [m.thu, 1], [at(6, 5), -1], [at(7), 1], [m.inside, 1], [at(13), 1], [m.sat, 1], [m.bake, -1], [m.fest, 1], [at(27, 5), -1], [at(27, 9), 1], [m.dance, 1], [m.sun, -1], [m.mill, 1]],
    [MATZ]: [[0, -1], [m.inside, 1], [m.sat, 1]], [KRUME]: [[0, 1], [m.inside, -1], [m.bake, 1], [m.fest, 1]], [ZWIRN]: [[0, 1], [m.inside, -1], [m.fest, -1], [m.comes + .8, 1]],
    [WIND]: [[0, 1], [end(17) + .3, -1]]
  };
  const heightAt = (w, x, t) => { if (between(t, m.way, m.sat)) return wy(x) + 12; return between(t, m.inside, m.room) || between(t, m.sat, m.bake) ? I : w === WIND ? V + 4 : V; };

  /* ---- what they do ---- */
  const REST = [12, 96], RESTF = [20, 94];
  const zero = { lean: 0, tilt: 0, lookX: 1, lookY: 0, brow: .4, worry: 0, smile: .5, eyes: 1, near: REST, far: RESTF };
  const act = (keys) => Object.fromEntries(Object.entries(zero).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const wave = (a, count) => Array.from({ length: count }, (_, i) => [a + i * .28, i % 2 ? [64, -76] : [34, -92], .26]);
  const tracks = {
    [JULE]: act({
      lean: [0, [[at(6), 10, .4], [at(6, 4), 14, .4], [at(7), -3, .2], [at(7, 5), 4, .3], [m.inside, 0, 0], [m.tie - .4, 7, .4], [m.tie + .8, 0, .4], [m.off, -8, .15], [at(15), 10, .3], [m.jump, 14, .3], [m.way, 13, 0], [m.peak, 5, 0], [at(18), -9, .25], [at(19), 5, .4], [at(20), 0, .4], [at(23), 6, .3], [at(23, 6), 2, .3], [m.sat, 0, 0], [m.dance, 0, 0]]],
      tilt: [-5, [[at(2), -12, .4], [m.hat, -16, .4], [m.thu, 10, 0], [at(6, 4), 14, .3], [at(7), -7, .2], [at(7, 3), 6, .3], [at(7, 5), -5, .3], [m.inside, 4, 0], [at(9), -6, .3], [at(10), 2, .3], [at(12, 6), -4, .3], [m.room, 4, 0], [at(13, 3), -8, .3], [m.tie, 2, .3], [end(13), 9, .8], [m.whistle, -7, .2], [m.off, -14, .2], [m.way, -5, 0], [m.peak, -7, 0], [at(18, 4), -14, .2], [at(19), 5, .3], [at(20), -7, .4], [at(21), 6, .3], [at(22), -5, .3], [at(22, 8), 8, .4], [at(23), -9, .3], [at(23, 7), 4, .3], [m.sat, -12, 0], [m.bake, -8, 0], [m.fest, 0, 0], [at(27), -5, .3], [at(27, 4), 6, .3], [at(28), -8, .3], [m.sun, -4, 0], [m.mill, -16, 0]]],
      lookX: [1, [[at(7), .4, .2], [at(7, 6), 1, .2], [m.whistle, .4, .2], [m.whistle + .7, 1, .2]]],
      lookY: [0, [[at(2), -.7, .4], [m.thu, .8, 0], [at(7), 0, .2], [at(8, 6), -.6, .4], [at(9), -.2, .3], [m.tie - .3, -.2, .3], [m.off, -1, .2], [m.jump, -.4, .3], [m.peak, -.4, 0], [m.sat, -.9, 0], [m.bake, -.3, 0], [at(28), -.4, .3], [m.sun, 0, 0], [m.mill, -1, 0]]],
      brow: [.6, [[m.hat, 1.6, .3], [m.thu, .8, 0], [at(7), 1.4, .2], [m.inside, .8, 0], [at(13, 3), 1.8, .2], [end(13), .4, .5], [m.whistle, 1.8, .15], [m.off, 2, .1], [at(15), .8, .3], [m.peak, 1.4, 0], [at(18, 4), 2, .15], [at(20), 1.2, .4], [m.sat, 1.4, 0]]],
      worry: [0, [[m.thu, .7, 0], [at(7), -.4, .3], [m.inside, .7, 0], [at(13, 3), 0, .2], [at(18, 4), .8, .2], [at(19), .2, .4], [at(21), .3, .3], [at(22, 8), .8, .4], [m.sat, 0, 0], [at(26), .8, .3], [at(27), .2, .3], [at(28, 2), 0, .4]]],
      smile: [.7, [[m.hat, .1, .3], [m.thu, -.3, 0], [at(7), -.4, .2], [m.inside, -.5, 0], [at(13, 3), 1, .2], [end(13), .4, .4], [m.off, .3, .1], [at(15), .8, .2], [m.way, .7, 0], [m.peak, .1, 0], [at(18, 4), -.5, .2], [at(20), .2, .4], [at(23), .6, .3], [m.sat, 1.2, 0], [at(26), -.3, .3], [at(27), .5, .2], [at(28, 3), 1.2, .4]]],
      eyes: [1, [[end(13), .55, .8], [m.whistle, 1.2, .12], [m.way, 1, 0], [at(18, 4), 1.25, .12], [at(19), 1, .4]]],
      near: [REST, [[at(6, 4), [40, 60], .4], [at(7), [52, 30], .25], [end(7), REST, .3], [m.tie - .4, [84, -20], .4], [m.tie + .9, REST, .4], [at(15), [70, 8], .3], [m.way, [30, 50], 0], [m.peak, REST, 0], [at(18, 4), [40, 20], .25], [at(19), REST, .4], [at(23), [50, 34], .3], [end(23), REST, .4], [m.sat, REST, 0]]],
      far: [RESTF, [[m.hat, [80, -50], .4], [m.hat + 1.6, RESTF, .4], [at(6, 5), [70, 50], .4], [at(7), [78, -6], .25], [at(7, 3), [60, 30], .3], [at(7, 6), [84, -10], .3], [end(7), RESTF, .3], [at(13, 3), [44, -84], .25], [at(13, 5), RESTF, .5], [m.tie - .4, [100, -34], .4], [m.tie + .9, RESTF, .4], [m.off + .1, [92, -50], .2], [at(15), [98, -34], .3], [m.way, [92, -30], 0], [m.peak, RESTF, 0], [at(19), [80, 6], .3], [at(19, 3), RESTF, .4], [at(21), [84, -6], .3], [end(21), RESTF, .4], [at(23), [88, -10], .3], [at(23, 6), [60, 30], .3], [at(23, 8), [96, 0], .3], [end(23), RESTF, .4], ...wave(m.sat + 1.2, 6), [m.sat + 3, RESTF, .3], [m.bake, [50, -80], 0], [m.fest, RESTF, 0], [at(27), [94, -12], .3], [at(27, 6), [60, 10], .3], [at(27, 9), [92, -4], .3], [end(27), RESTF, .4], [m.sun, RESTF, 0], ...wave(at(31, 8), 9), [m.last, [34, -92], 0], ...wave(at(32), 14), [end(32) + 3, [40, -88], .3]]]
    }),
    [MATZ]: act({
      lean: [0, [[at(5, 6), 0, .2], [m.coat + .2, 8, .3], [end(5), 0, .4], [m.inside, 5, 0], [m.sat, 0, 0]]],
      tilt: [-6, [[m.still, -12, .5], [m.wed, 6, 0], [m.coat + .2, -14, .3], [m.inside, -10, 0], [at(9), 6, .4], [at(9, 2), -3, .3], [at(10), 5, .4], [m.sat, -8, 0], [m.fest, 0, 0]]],
      lookY: [-.3, [[m.still, -1, .4], [m.wed, .3, 0], [m.coat + .2, -1, .2], [m.inside, -1, 0], [at(9), .1, .3], [m.sat, -.8, 0], [m.fest, 0, 0]]],
      brow: [.5, [[m.still, 1.6, .3], [m.wed, .4, 0], [m.coat + .2, 2, .15], [m.inside, .8, 0], [m.sat, 1.6, 0], [m.comes + 1, 1.7, .3], [m.dance, 1, 0]]],
      worry: [0, [[m.still, .6, .3], [m.wed, 0, 0], [m.coat + .3, .7, .2], [m.inside, 1, 0], [m.sat, 0, 0]]],
      smile: [.8, [[m.still, -.1, .4], [m.wed, .5, 0], [m.coat + .3, -.6, .2], [m.inside, -.8, 0], [m.sat, 1.2, 0], [m.comes + 1.2, .1, .3], [at(28, 4), 1, .4]]],
      near: [REST, [[m.coat + .3, [62, 24], .3], [end(5), REST, .4], [m.inside, REST, 0], [at(9), [48, 40], .3], [end(9) + .2, REST, .4], [m.sat, [50, 30], 0], [m.fest, REST, 0]]],
      far: [RESTF, [[m.coat + .2, [84, -60], .3], [end(5), RESTF, .4], [m.inside, [98, -34], 0], [at(9), [70, 24], .35], [end(9) + .2, RESTF, .4], [m.sat, [62, -70], 0], [m.fest, RESTF, 0]]]
    }),
    [KRUME]: act({
      lean: [0, [[m.gloves + .2, -5, .2], [m.gloves + 1.1, 4, .4], [m.inside, 0, 0], [m.bake, -7, 0], [m.bake + 1.9, 0, .4]]],
      tilt: [0, [[m.gloves + .1, 6, .2], [m.gloves + 1, -14, .3], [m.inside, 3, 0], [at(10), -6, .3], [at(10, 2), 5, .3], [m.bake, -4, 0], [m.fest, 0, 0]]],
      lookY: [0, [[m.gloves, .5, .2], [m.gloves + 1, -1, .3], [m.inside, 0, 0], [m.bake, .1, 0]]],
      brow: [.6, [[m.gloves + .2, 2, .15], [m.inside, .8, 0], [m.bake, 1.2, 0], [m.comes + 1, 1.8, .3], [m.dance, 1, 0]]],
      worry: [0, [[m.gloves + .9, .8, .2], [m.inside, .9, 0], [m.bake, 0, 0], [at(26), .4, .3], [m.dance, 0, 0]]],
      smile: [.8, [[m.gloves + .2, -.4, .2], [m.inside, -.6, 0], [m.bake, 1.3, 0], [m.comes + 1.1, .1, .3], [at(28, 4), 1.1, .4]]],
      near: [[48, 34], [[m.tue, [52, 34], 0], [m.gloves + 1.3, [48, 20], .3], [m.wed, REST, 0], [at(10), [46, 40], .3], [end(10) + .2, REST, .4], [m.bake, [84, -2], 0], [m.bake + 1.9, REST, .4], [m.fest, REST, 0]]],
      far: [[56, 30], [[m.tue, [62, 26], 0], [m.gloves + 1, [72, -70], .3], [m.wed, RESTF, 0], [at(10), [74, 10], .3], [end(10) + .2, RESTF, .4], [m.bake, [96, -2], 0], [m.bake + 1.9, [84, -20], .4], [m.fest, RESTF, 0]]]
    }),
    [ZWIRN]: act({
      lean: [0, [[m.hat, -6, .2], [at(3), 9, .2], [m.inside, 0, 0], [at(26), 8, .25], [at(27), 0, .4], [at(28), -5, .2], [at(28, 3), 0, .3], [end(28) + .1, 26, .4], [end(28) + .85, 0, .4]]],
      tilt: [0, [[m.hat, -14, .25], [at(3), -8, .2], [at(3, 2), -16, .3], [m.inside, 2, 0], [at(11), -7, .3], [at(11, 3), 6, .3], [m.fest, 0, 0], [at(26), -8, .2], [at(26, 3), 5, .3], [at(27), 4, .4], [at(28), -8, .2], [at(28, 2), 6, .3], [at(28, 8), -5, .3], [end(28) + .1, 8, .3], [m.dance, 0, .3]]],
      lookY: [0, [[m.hat, -1, .2], [m.inside, 0, 0], [m.fest, 0, 0], [at(27), .6, .3], [at(28), 0, .3]]],
      brow: [.5, [[m.hat, 2, .15], [m.inside, .6, 0], [at(11), 1.3, .3], [m.fest, .8, 0], [m.comes + 1, 1.9, .3], [at(26), .6, .2], [at(27, 5), 1.6, .4], [at(28), 1.9, .2], [at(28, 3), 1, .3]]],
      worry: [0, [[at(3), -.8, .2], [m.inside, .9, 0], [at(11), -.3, .3], [m.fest, 0, 0], [at(26), -1, .2], [at(27, 5), .6, .4], [at(28), 0, .2]]],
      smile: [.6, [[m.hat, -.3, .2], [m.inside, -.6, 0], [m.fest, .8, 0], [m.comes + 1, 0, .3], [at(26), -.6, .2], [at(27, 5), 0, .4], [at(28), .8, .2], [at(28, 3), 1.2, .3]]],
      near: [REST, [[m.hat, [50, 30], .3], [at(3), [62, 14], .2], [end(3) + .6, REST, .4], [at(11), [52, 30], .3], [end(11), REST, .4], [m.fest, REST, 0], [at(26), [40, 50], .3], [at(27), REST, .4], [end(28) + .1, [40, 40], .3], [end(28) + 1, REST, .3]]],
      far: [RESTF, [[m.hat, [60, -78], .3], [at(3), [80, -66], .2], [end(3) + .6, RESTF, .4], [at(11), [84, -8], .3], [at(11, 4), [70, -40], .3], [end(11) + .1, RESTF, .4], [m.fest, RESTF, 0], [at(26), [100, -12], .2], [at(27), RESTF, .5], [at(28), [60, -10], .25], [at(28, 2), [88, -4], .3], [at(28, 6), [70, 20], .3], [end(28) + .1, [20, 60], .3], [end(28) + 1, RESTF, .3]]]
    }),
    [WIND]: act({
      lean: [0, [[at(20), 3, .4], [at(20, 4), -3, .4], [at(22), 5, .5], [at(22, 8), -4, .4], [at(23, 5), -8, .3], [end(23) + .3, 0, .4], [m.fest, 0, 0], [end(28) + .5, 24, .4], [end(28) + 1.1, 0, .3]]],
      tilt: [-8, [[end(17) + .3, 0, .5], [at(20), -6, .4], [at(20, 5), 6, .4], [at(20, 8), 14, .4], [at(21), 8, .3], [at(22), -5, .4], [at(22, 8), -12, .4], [at(23), 4, .4], [at(23, 5), -12, .3], [m.fest, 4, 0], [at(26), 14, .3], [at(27), 8, .3], [at(28, 3), -8, .3], [m.dance, 0, .3]]],
      smile: [.3, [[at(20, 8), -.4, .4], [at(22, 8), .8, .5], [at(23, 5), 1.2, .3], [m.fest, .7, 0], [at(26), -.6, .3], [at(28, 3), 1.2, .3]]],
      near: [REST, [[at(20), [50, 40], .4], [at(20, 8), REST, .6], [at(22, 8), [46, -4], .4], [end(22), REST, .5], [at(23, 5), [54, 10], .3], [m.fest, REST, 0], [at(26), [44, 30], .3], [at(28, 3), [48, 10], .4], [m.dance, REST, .3]]],
      far: [RESTF, [[at(20), [84, -4], .4], [at(20, 5), [60, 30], .4], [at(20, 8), RESTF, .5], [at(22, 2), [80, 4], .4], [at(22, 8), [34, -92], .4], [at(22, 10), [70, 0], .4], [end(22), RESTF, .5], [at(23, 5), [72, -30], .3], [end(23) + .3, [40, -90], .4], [m.fest, RESTF, 0], ...wave(m.comes + 2.4, 4), [m.comes + 3.6, RESTF, .4], [at(26), [58, 34], .3], [at(28, 3), [30, -84], .4], [end(28) + .5, [30, 50], .3], [m.dance, RESTF, .3]]]
    })
  };

  /* ---- what flies: a start, an end, how long ---- */
  const flights = [
    { key: "flyHat", from: m.hat, over: 3.4, a: [476, 372], b: [1010, -160], up: 150, spin: 300, size: .84 },
    { key: "flyGloves", from: m.gloves, over: 3.2, a: [300, 430], b: [900, -120], up: 130, spin: -260, size: 1.05 },
    { key: "flyCoat", from: m.coat, over: 3.6, a: [1012, 486], b: [-160, 60], up: 340, spin: -60, size: .72 }
  ];
  const flight = (q, t) => { const p = clamp((t - q.from) / q.over), e = p * p * (1.6 - .6 * p); return [lerp(q.a[0], q.b[0], e), lerp(q.a[1], q.b[1], e) - Math.sin(e * Math.PI) * q.up + Math.sin(p * 9) * 16 * p, q.spin * e]; };

  /* ---- the camera ---- */
  const mid = [640, 360, 1], home = [640, 400, 1.25];
  const camera = track([700, 340, 1.12], [
    [.2, [790, 300, 1.32], at(1, 7)], [at(1, 9), [880, 260, 1.55], 2.2], [m.still + .5, [900, 250, 1.6], .8], [at(2, 7) - .1, [520, 430, 1.6], .9], [m.hat + .3, [600, 330, 1.3], 1.1], [at(3) - .12, [520, 420, 1.75], 0], [at(3, 2), [600, 360, 1.35], 1],
    [m.tue, [330, 450, 1.75], 0], [m.gloves + .3, [440, 380, 1.4], 1.2], [m.wed, [970, 430, 1.7], 0], [m.coat + .3, mid, 1.5], [m.thu, [600, 470, 1.75], 0], [m.boots - .4, [760, 470, 1.5], .6], [at(7) - .12, [650, 500, 2], 0],
    [m.inside, [640, 380, 1.08], 0], [at(8, 1), [640, 330, 1.25], 2.4], [at(9) - .12, [520, 480, 1.9], 0], [at(10) - .12, [905, 480, 1.9], 0], [at(11) - .12, [1080, 460, 1.8], 0], [at(12) - .1, [1000, 330, 1.6], .8], [at(12, 5), [1070, 215, 2], .8], [at(12, 9), [700, 420, 1.2], 1.4],
    [m.room, [560, 400, 1.2], 0], [at(13, 5), [760, 390, 1.55], 1.5], [end(13), [740, 380, 1.7], 1], [m.off - .2, [760, 340, 1.4], .5], [at(15) - .1, [720, 420, 1.8], .3]
  ]);
  const NEARJ = [PX - 170, PY - 185, 1.65], NEARW = [PX - 20, PY - 210, 1.95], BOTH = [PX - 110, PY - 175, 1.5];
  const peakCam = track([PX - 160, PY - 130, 1.05], [[m.peak + .2, [PX - 60, PY - 170, 1.45], at(17, 6) - m.peak], [at(17, 6), [PX, PY - 230, 1.8], .5], [at(17, 8), [PX, PY - 150, 1.9], .5], [at(17, 10), [PX, PY - 120, 2], .5], [at(17, 13), [PX, PY - 50, 2.3], .5], [end(17) + .2, BOTH, .9], [at(18, 1), [PX - 4, PY - 270, 2.7], 1.4], [at(19) - .12, NEARJ, 0], [at(20) - .12, NEARW, 0], [at(20, 6), [PX - 10, PY - 220, 2.2], 1.5], [at(21) - .12, NEARJ, 0], [at(22) - .12, NEARW, 0], [at(22, 8), BOTH, 1.6], [at(23) - .12, NEARJ, 0], [at(23, 5), BOTH, .9], [end(23) + .3, [PX - 120, PY - 230, 1.1], 1.4]]);
  const lateCam = track([900, 270, 1.45], [
    [m.sat + .3, [820, 320, 1.15], 1.6], [m.bake - .01, [640, 400, 1.2], 0], [m.bake + .1, [610, 430, 1.35], 2], [m.fest, [560, 390, 1.12], 0], [m.comes + .5, [720, 400, 1.18], 2.2], [at(25, 9), [820, 420, 1.35], 1.2], [at(26) - .12, [760, 430, 1.65], 0], [at(26, 4), [860, 430, 1.55], .7], [at(27) - .12, [850, 460, 1.7], 0], [at(27, 7), [690, 430, 1.3], 1.2], [at(28) - .12, [870, 430, 1.6], 0], [end(28), [830, 420, 1.35], .5],
    [m.dance, [600, 410, 1.2], .8], [m.dance + 2, [640, 370, 1.03], 4], [m.sun, [560, 440, 1.5], 0], [at(30, 1), [580, 440, 1.45], .6], [at(30, 9), [720, 390, 1.18], 1.6], [m.mill, [860, 240, 1.75], 0], [at(31, 6), [800, 370, 1.2], 1.6], [m.last, [880, 520, 1.9], 0], [end(32) + .2, [800, 350, 1.08], 2.6]
  ]);
  const insideCam = track([690, 420, 1.15], [[at(24, 5), [760, 460, 1.4], 1.8]]);
  const milling = at(24, 3);      // on Saturday: first the sails, then the wheel inside

  const cuts = [m.tue, m.wed, m.thu, m.inside, m.room, m.way, m.peak, m.sat, milling, m.bake, m.fest, m.sun], cut = track(0, cuts.flatMap((c) => [[c - .18, 1, .16], [c + .02, 0, .28]]));
  const card = track(0, [[at(2) - .1, 1, .3], [m.inside - .25, 0, .2], [m.sat + .2, 1, .3], [m.bake + 1, 0, .3], [m.sun + .1, 1, .3], [m.mill - .3, 0, .3]]);
  const days = [[0, "Montag"], [m.tue, "Dienstag"], [m.wed, "Mittwoch"], [m.thu, "Donnerstag"], [m.sat, "Samstag"], [m.sun, "Sonntag"]], taken = [m.hat + .4, m.gloves + .4, m.coat + .4, m.boots + .3];
  const labels = [
    { at: at(1, 5) - .1, text: "die Windmühle", x: 945, y: 440, up: false, until: 1.5 }, { at: at(1, 12) + .1, text: "die Flügel", x: 945, y: 236, up: false, until: 1.4 },
    { at: m.gloves + .5, text: "die Handschuhe", x: 0, y: 0, up: false, until: 1.4, on: "flyGloves" }, { at: m.coat + .7, text: "der Mantel", x: 0, y: 0, up: false, until: 1.5, on: "flyCoat" }, { at: at(6, 5), text: "die Stiefel", x: 0, y: 0, up: true, until: 1.4, on: "boots" },
    { at: at(13, 9) + .4, text: "der Schal", x: 900, y: 556, up: false, until: 1.4 }
  ];

  const poses = NAMES.map((w) => toonPuppet(svg, w, LOOKS[w])), alive = mill.alive(n, api.calm), leaves = [...n.leaves.children], notes = [...n.notes.children], ribbon = [...n.ribbon.querySelectorAll("[data-r]")], curls = [...n.curl.children];
  const root = (w) => svg.querySelector('[data-toon="' + w + '"]'), tint = (w, part, colour) => ["N", "F"].forEach((s) => { root(w).querySelectorAll('[data-t="' + part + s + '"] > path').forEach((e, i) => { if (part === "hand" ? i < 2 : i < 1) e.setAttribute("fill", colour); }); });
  /* the wind has no head: only the face made of curls and the hat stay */
  const windHead = root(WIND).querySelector('[data-t="head"]'), smile = { setAttribute: (a, v) => root(WIND).querySelectorAll("[data-smile]").forEach((e) => e.setAttribute(a, v)) };
  [...windHead.children].forEach((e) => { if (!e.dataset.face && e.dataset.t !== "hat") e.style.display = "none"; });
  curls.forEach((e, i) => e.setAttribute("stroke-dasharray", "210 340"));

  const hatOn = (key, w, p) => { const s = LOOKS[w].size, st = p.step || 0, up = (p.hop || 0) + Math.abs(Math.sin(p.stride)) * 7 * st; put(key, p.x, p.y, " scale(" + f(s * p.dir) + "," + s + ") translate(0," + f(-up) + ") rotate(" + f(p.lean) + ",0,-90) translate(4,-272) rotate(" + f(p.tilt) + ",0,40) translate(0,-40)"); };
  /* A scarf from one end: angle in degrees, 0 is to the right; it ripples along its length. */
  const flutter = (x, y, a, len, wild, t) => { let d = ""; const r = a * Math.PI / 180; for (let i = 0; i <= 12; i++) { const p = i / 12, w = Math.sin(p * 6 - t * 7) * wild * p, u = len * p; d += (i ? "L" : "M") + f(x + Math.cos(r) * u - Math.sin(r) * w) + "," + f(y + Math.sin(r) * u + Math.cos(r) * w); } ribbon.forEach((e) => e.setAttribute("d", d)); };

  return function render(t) {
    const quiet = api.calm ? cuts.concat(0).filter((c) => c <= t).pop() + .01 : t;
    const where = t < m.inside ? "village" : t < m.room ? "inside" : t < m.way ? "room" : t < m.sat ? "way" : between(t, milling, m.bake) ? "inside" : "village";
    const night = between(t, m.fest, m.sun) ? 1 : 0, spin = api.calm ? 24 : turn(t);
    /* camera */
    let c;
    if (t < m.way) c = camera(quiet); else if (t < m.peak) { const x = X[JULE](t), z = 1.12; c = [x + 170, Math.min(wy(x + 120) - 220, 420), z]; } else if (t < m.sat) c = peakCam(quiet); else if (where === "inside") c = insideCam(quiet); else c = lateCam(quiet);
    const [cx, cy, z] = c, free = where === "way", hw = 640 / z, hh = 360 / z, x = free ? cx : Math.max(hw, Math.min(1280 - hw, cx)), y = free ? cy : Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    const climbing = clamp((x - 1500) / 3000);
    alive(t, { place: where, turn: spin, night, fest: between(t, m.fest, m.sun) ? 1 : between(t, m.bake, m.fest) ? .3 : 0, flour: t >= m.sat ? 1 : 0, line: t >= m.sun, drift: t < m.still ? t * 6 : m.still * 6, moonX: t < m.peak ? 1010 - climbing * 160 : 640 + (PX - x) * z * .55, moonY: t < m.peak ? 210 : 300 + (PY - 190 - y) * z * .4, moonS: t < m.peak ? 1 : 1.2 + z * .75, far: x });

    /* people */
    const hands = {}, body = {};
    NAMES.forEach((w, i) => {
      const px = X[w](t), here = px > OFF + 1 && !(where === "inside" && t >= m.sat && w !== MATZ && w !== JULE); show("p" + i, here); if (!here) return;
      const p = api.life(w, { ...tracks[w], x: () => px, y: () => heightAt(w, px, t) }, t), v = (X[w](t + .04) - X[w](t - .04)) / .08, walking = Math.abs(v) > 4 && Math.abs(v) < 2600;
      p.dir = (dirs[w].filter((d) => d[0] <= t).pop() || [0, 1])[1]; if (walking && Math.abs(v) > 60 && !between(t, m.bake, m.fest)) p.dir = v > 0 ? 1 : -1;
      p.step = walking ? Math.min(1, Math.abs(v) / 170) : 0; p.stride = px * p.dir * (w === JULE ? .042 : .034); if (w === WIND && !walking) { p.step = .35; p.stride = -1.2; } p.hat = 0; p.scarf = w === WIND ? 1 : 0; p.hop = 0;
      if (between(t, m.dance, m.sun)) { const q = (t - m.dance) / .495; p.hop = Math.abs(Math.sin(q * Math.PI)) * 26; p.lean = Math.sin(q * Math.PI + i) * 8; p.dir = (Math.floor(q / 4) + i) % 2 ? 1 : -1; const up = [40 + Math.sin(q * Math.PI) * 26, -84]; p.far = up; p.near = Math.floor(q / 2 + i) % 2 ? [60, 12] : [20, 70]; p.smile = 1.2; p.worry = 0; p.lookY = -.1; p.tilt = Math.cos(q * Math.PI) * 6; if (api.calm) p.hop = 0; }
      if (between(t, m.jump, m.way)) p.hop = Math.sin(clamp((t - m.jump) / .7) * Math.PI * .8) * 60;
      if (w === WIND && !between(t, m.dance, m.sun) && !api.calm) p.hop = 5 + Math.sin(t * 2.1) * 5;       // it hardly touches the ground
      hands[w] = poses[i](p); body[w] = p;
    });
    tint(JULE, "boot", t >= m.thu && t < m.last + 99 ? "#f4efe2" : YELLOW); tint(KRUME, "hand", t < m.tue || between(t, m.tue, m.gloves) ? ORANGE : LOOKS[KRUME].hand);

    /* the hat, on her head and on the wind's */
    show("hatOn", t < m.hat); if (t < m.hat) hatOn("hatOn", ZWIRN, body[ZWIRN]);
    const windy = !!body[WIND]; show("windHat", windy); if (windy) { hatOn("windHat", WIND, body[WIND]); const p = body[WIND], o = p.mouth[0]; smile.setAttribute("d", "M8," + f(28 - p.smile * 3) + "Q24," + f(30 + p.smile * 9 + o * 16) + " 42," + f(28 - p.smile * 3) + (o > .08 ? "Q24," + f(26 + p.smile * 6 - o * 6) + " 8," + f(28 - p.smile * 3) : "")); }

    /* things in the air, and the curls of wind that carry them */
    let curl = null;
    flights.forEach((q) => { const on = between(t, q.from, q.from + q.over); show(q.key, on); const [fx, fy, r] = flight(q, t); if (on) { put(q.key, fx, fy, " rotate(" + f(r) + ") scale(" + q.size + ")"); curl = [fx, fy + 40, q.b[0] > q.a[0] ? 1 : -1]; } if (between(t, q.from - .8, q.from)) curl = [q.a[0] - (q.b[0] > q.a[0] ? 1 : -1) * 460 * (q.from - t), q.a[1] + 30, q.b[0] > q.a[0] ? 1 : -1]; });
    show("coatHook", between(t, m.wed, m.coat)); put("coatHook", 1012, 486, " scale(.72) rotate(" + f(Math.sin(t * 5) * 3) + ")");
    const tip = between(t, m.thu, at(7) - .1), bx = (s) => 600 - 0 + Math.max(0, t - m.boots + .3 + s) * 120; [0, 1].forEach((i) => { show("boot" + (i + 1), tip); const h = t > m.boots - .3 ? Math.abs(Math.sin((t - m.boots) * 7.8 + i * 1.57)) * 26 : 0; put("boot" + (i + 1), bx(0) + 170 + i * 42, 676 + i * 8 - h, " rotate(" + f(-h * .7) + ") scale(.8)"); });
    if (tip && t > m.boots - .3) curl = [bx(0) + 120, 650, 1];

    /* the scarf */
    const inRoom = t >= m.tie && t < m.way, chased = between(t, m.way, m.peak), onMill = t >= m.sun, [sx, sy] = mill.SILL;
    show("ribbon", inRoom || chased || onMill); show("knot", (inRoom && t < m.off) || onMill);
    if (inRoom) { const p = clamp((t - m.off) / 2.4), blow = clamp((t - m.whistle) / .8); if (p <= 0) { flutter(sx + 38, sy + 12, 88 - blow * 60, 150, 8 + blow * 16, t); put("knot", sx + 38, sy + 12); } else { const e = p * p; flutter(lerp(sx + 38, 640, e), lerp(sy + 12, 190, e), 28 - 40 * e, 150 * (1 - .75 * e), 26 * (1 - .6 * e), t); } if (t > m.whistle) curl = [lerp(1000, 700, clamp((t - m.whistle) / 3)), lerp(470, 220, clamp((t - m.whistle) / 3)), -1]; }
    if (chased) { const jx = X[JULE](t), fx = jx + 330 + Math.sin(t * 2.3) * 40, fy = wy(fx) - 260 + Math.sin(t * 3.1) * 34; flutter(fx, fy, 186, 150, 24, t); curl = [fx + 20, fy + 20, 1]; }
    if (onMill) { const [kx, ky] = mill.sailTip(spin, 0); flutter(kx, ky, 172 + Math.sin(t * 2) * 8, 118, 18, t); put("knot", kx, ky, " scale(.9)"); if (t > end(32) + .5) curl = [1150 - (t - end(32)) * 170, 300, -1]; }
    if (windy && between(t, end(23) + .3, m.sat)) curl = [PX - 40, PY - 330, 1];
    if (between(t, m.sat, m.sat + 2.2)) curl = [620 + (t - m.sat) * 170, 260, 1];
    show("curl", !!curl); if (curl) { put("curl", curl[0], curl[1], " scale(" + curl[2] + ",1)"); n.curl.setAttribute("opacity", ".85"); curls.forEach((e, i) => e.setAttribute("stroke-dashoffset", f(-(t * 420 + i * 160) % 550))); }
    show("leaves", !!curl && !between(t, m.thu, at(7))); if (curl) leaves.forEach((e, i) => { const q = t * 3 + i * 1.9; e.setAttribute("transform", "translate(" + f(curl[0] + Math.cos(q) * (90 + i * 13)) + "," + f(curl[1] + 40 + Math.sin(q * 1.3) * (34 + i * 7)) + ") rotate(" + f(q * 90) + ") scale(.62)"); });

    /* the cake on its way, the washing line, the music */
    const carry = between(t, m.bake, m.bake + 1.75); show("carried", carry); if (carry) put("carried", (hands[KRUME].near[0] + hands[KRUME].far[0]) / 2 + 44, hands[KRUME].far[1] - 12, " scale(1.05)"); n.wmTable.style.display = ""; n.wmTable.lastChild.style.display = carry ? "none" : "";
    [["lineHat", 420], ["lineGloves", 535], ["lineCoat", 640], ["lineBoots", 742]].forEach(([k, lx], i) => { show(k, t >= m.sun); put(k, lx, mill.lineY(lx), " rotate(" + f(Math.sin(t * 1.8 + i) * 4) + ") scale(.78)"); });
    const jig = between(t, m.dance, m.sun) && !api.calm; show("notes", jig); if (jig) notes.forEach((e, i) => { const q = ((t - m.dance) * .5 + i / 6) % 1; e.setAttribute("transform", "translate(" + f(240 + i * 150 + Math.sin(q * 7 + i) * 22) + "," + f(330 - q * 170) + ")"); e.setAttribute("opacity", f(Math.sin(q * Math.PI))); });

    /* laid over the picture */
    const k = card(t); show("log", k > .01); n.log.setAttribute("opacity", f(k)); put("log", 194, 90, " scale(" + f(.9 + .1 * k) + ")");
    const day = days.filter((d) => d[0] <= t).pop()[1]; if (n.day.textContent !== day) n.day.textContent = day;
    taken.forEach((q, i) => show("icon" + i, t >= q));
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));
    const l = labels.find((q) => between(t, q.at, q.at + q.until));
    if (l && l.on) { const q = flights.find((e) => e.key === l.on), [lx, ly] = q ? flight(q, t) : [bx(0) + 190, 640]; n.label.innerHTML = api.label({ ...l, x: lx, y: ly - (q ? 50 : 0), up: true }, t - l.at, z, l.until); } else n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
