/*
 * Wo geht es hier zum Sommer?
 *
 * The snowman asks the way three times and is smaller every time; what he loses waters the
 * flowers behind him, and the flowers bring help. In the end the way he took is the answer.
 */

import { toon, toonPuppet, snowman, snowmanPuppet, mole, molePuppet, stork, storkPuppet } from "../../engine/toons.js";
import { track, lerp } from "../../engine/timeline.js";
import * as way from "../../engine/places/southward.js";

export const gaps = { 1: 2.7, 2: .8, 3: .8, 4: .6, 5: .8, 6: .9, 7: 2.4, 8: 3.2, 9: 1.2, 10: .8, 11: .5, 12: 1, 13: 1.7, 14: .9, 15: 1, 16: .7, 17: 3, 18: 2, 19: 1, 20: 1, 21: .7, 22: .8, 23: .9, 24: 3.6, 25: 1.6, 26: .5, 27: 1.1, 28: 1.3, 29: 1.3, 30: 1.5, 31: 1.8, 32: .9 };
export const tail = 6.5;
export const extras = [];
export const words = [
  ["der Schneemann", "snowman"], ["der Eiswagen", "ice cream van"], ["die Spur", "trail, tracks"], ["tropfen (er hat getropft)", "to drip (he dripped)"], ["der Schatten", "shade, shadow"], ["die Blume, die Blumen", "flower, flowers"], ["blühen", "to be in bloom"], ["immer kleiner, immer größer", "smaller and smaller, bigger and bigger"],
  ["Entschuldigung, wo geht es hier zum Sommer?", "Excuse me, which way is it to summer?"], ["Immer geradeaus!", "Straight ahead!"], ["Das macht nichts.", "That doesn't matter. It's all right."]
];

const base = { hip: -76, blush: "#dd7f63" };
const LOOKS = {
  Rosa: { ...base, size: .88, skin: "#c98a62", hair: "#a8432f", style: "bun", fringe: false, coat: "#5fb8a8", dark: "#2c6f66", lit: "#a8e6d8", trim: "#fff6e6", trousers: "#5a5f8a", boots: "#8a4a3a", hand: "#c98a62", scarf: "#f2647f", hat: "#f2647f", hatDark: "#a83a55" },
  Pia: { ...base, size: .64, skin: "#8f5f42", blush: "#b5573a", hair: "#2a1a1c", style: "tails", fringe: false, coat: "#ffd24d", dark: "#c08a1c", lit: "#fff0a8", trim: "#f2647f", trousers: "#8f5f42", boots: "#f2647f", hand: "#8f5f42", scarf: "#f2647f", hat: "#ffd24d", hatDark: "#c08a1c" }
};
const TOP = { hat: "#2f3a55", hatDark: "#1a2236", band: "#d6453a", scarf: "#f28a2e", scarfDark: "#c4601a" };
const SMALL = [["Klein1", { hat: "#5fb8a8", hatDark: "#2c6f66", band: "#ffd24d", scarf: "#f2647f", scarfDark: "#a83a55" }], ["Klein2", { hat: "#8f6bc0", hatDark: "#54377d", band: "#ffb0c0", scarf: "#5fa8ee", scarfDark: "#2f6aa8" }], ["Klein3", { hat: "#d6453a", hatDark: "#7d2420", band: "#fff0c4", scarf: "#6fb055", scarfDark: "#3f7a30" }]];
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

/* A straw hat, the middle of its brim at 0,0, 170 wide. */
const STRAW = '<path d="M-84,0Q-60,-16 0,-18T84,0Q60,18 0,18T-84,0Z" fill="#f3d487" stroke="#a87c2c" stroke-width="3"/><path d="M-44,-6C-44,-50 -26,-62 0,-62C26,-62 44,-50 44,-6Q0,10 -44,-6Z" fill="#f8e0a0" stroke="#a87c2c" stroke-width="3"/><path d="M-45,-20Q0,-4 45,-20V-6Q0,10 -45,-6Z" fill="#f2647f"/><path d="M-34,-40Q0,-30 34,-40M-68,2Q0,18 68,2" fill="none" stroke="#c99c48" stroke-width="3" opacity=".7"/>';
/* The picture of the summer, 300 by 210 round 0,0. */
const PICTURE = (id) => '<rect x="-150" y="-105" width="300" height="210" rx="8" fill="#fffdf6" stroke="#b9a98a" stroke-width="3"/><clipPath id="' + id + '"><rect x="-138" y="-93" width="276" height="186" rx="3"/></clipPath><g clip-path="url(#' + id + ')"><rect x="-140" y="-95" width="280" height="120" fill="url(#soHot)"/><circle cx="76" cy="-50" r="50" fill="url(#soGlow)"/><circle cx="76" cy="-50" r="20" fill="url(#soSun)"/><path d="M-140,-6H140V60H-140Z" fill="url(#soSea)"/><g transform="translate(-34,26) scale(.62)">' + way.BOAT + '</g><path d="M-140,56Q-40,40 40,52T140,46V100H-140Z" fill="url(#soSand)"/></g>';
/* How big he is on the way: five of him, and one is today. */
const SHAPE = '<circle cy="-15" r="16"/><circle cy="-40" r="12"/><circle cy="-60" r="9.500"/><path d="M-14,-66H14V-70H9V-84H-9V-70H-14Z"/>', SIZES = [1, .78, .56, .38, .22];
const LOG = '<g data-s="log"><rect x="-190" y="-58" width="380" height="116" rx="20" fill="#fffdf8" stroke="#3f7fb8" stroke-width="5"/><path d="M-168,40H168" stroke="#c3d5ea" stroke-width="4" stroke-linecap="round"/>' + SIZES.map((z, i) => '<g transform="translate(' + (-140 + i * 70) + ',38) scale(' + (z * .95).toFixed(2) + ')"><g fill="#d5e0ee">' + SHAPE + '</g><g data-s="day' + i + '" fill="#3f7fb8">' + SHAPE + '<path d="M9,-61L22,-58L9,-56Z" fill="#f0862e"/></g></g>').join("") + '</g>';

const COUNT = 15;
const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
export function draw() {
  const who = (w) => toon(w, LOOKS[w]).replace('<g data-t="hat">', (w === "Pia" ? '<g data-s="strawOn"><g transform="translate(2,-40) rotate(-6) scale(.98)">' + STRAW + '</g></g>' : "") + '<g data-t="hat">');
  return '<defs>' + way.PAINT + '</defs><g data-s="world">' + way.BACK + g("trail", '<path data-s="slide" d="" fill="none" stroke="#a9c0de" stroke-linecap="round" stroke-width="40" opacity=".9"/><path data-s="slide2" d="" fill="none" stroke="#dfeaf6" stroke-linecap="round" stroke-width="22"/>') + g("van", way.VAN) + g("blooms", Array.from({ length: COUNT }, (_, i) => '<g>' + way.flower(i) + '</g>').join("")) + g("many", Array.from({ length: 64 }, (_, i) => '<g>' + way.flower(i * 5 + (i >> 2)) + '</g>').join("")) + g("tinyVan", way.VAN.replace(/data-s="[^"]*"/g, "").replace(/<path d="M-210,-222Q[^>]*><path d="M-98,-396[^>]*>/, "").replace(/soCab/g, "ctCab")) +
    g("rosa", who("Rosa")) + way.BAR + g("mole", mole()) + g("stork", stork()) + g("pia", who("Pia")) + SMALL.map(([k, l]) => snowman(k, l)).join("") + snowman("Balduin", TOP) + g("straw", STRAW) + g("photo", '<g transform="scale(.3)">' + PICTURE("ctPic1") + '</g>') + way.FRONT + g("label", "") + '</g>' + way.EDGE + g("bigPhoto", PICTURE("ctPic2")) + LOG + '<rect data-s="cut" width="1280" height="720" fill="#f4f9ff"/>';
}

/* The moments both the picture and the sound need. */
function marks(T) {
  const at = T.at, end = T.end;
  return {
    show: at(5, 1), card: at(5, 5) - .2, morning: at(7) - 1.2, road: at(8) - 3, hello: at(9) - .3, up: at(9, 5) - .1, on: at(12) - .3, meadow: at(13) - .9, meet: at(13, 12) - .3, scared: at(17) - 2.8, brave: at(17, 5), beach: at(18) - 1.3, sees: at(20, 7), run: at(21) - .4, shade: at(22, 1),
    sad: at(24) - 3.3, van: at(24) - .6, stop: end(24) + .3, there: at(25) - .2, view: at(27) - .5, inside: at(28) - .6, drop: at(28, 3), home: at(30) - .8, grow: [0, 1, 2, 3].map((i) => at(30, 8) + i * .95), thaw: at(31) - 1.1, point: at(32) - .15, last: end(32) + .7
  };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T), hops = (a, b, every, key, v) => { const l = []; for (let t = a; t < b; t += every) l.push([key, t, v]); return l; };
  return {
    beds: [["wind", 0, m.road, .16], ["birds", m.road, m.beach, .2], ["brook", m.meadow, m.beach, .08], ["sea", m.beach, m.view, .22], ["birds", m.view, m.inside, .22], ["hum", m.inside, m.home, .1], ["sea", m.inside, m.home, .08], ["wind", m.home, m.thaw, .16], ["birds", m.thaw, T.duration, .16]],
    cues: [["snow", 1.2, .2], ["paper", m.show + .2, .35], ["dot", m.card + .2, .2], ["gust", m.morning + .1, .2], ["snow", at(7, 9), .3], ["snow", at(7, 9) + .6, .25], ...hops(m.road + .5, m.hello - .1, .56, "drip", .3), ["dot", at(8, 6), .25], ["grow", m.up - .1, .16], ["drip", at(10, 6), .4], ["drip", at(10, 6) + .45, .35], ["drip", at(11, 1), .3], ...[0, .44, .88, 1.32].map((d) => ["dot", at(12, 1) + d + .1, .24]),
      ...hops(m.meadow + .3, m.meet, .62, "drip", .22), ["clatter", at(13, 16) - .1, .35], ["clatter", end(15) + .05, .2], ["drip", at(16, 1), .35], ...hops(m.brave, m.beach - .4, .62, "drip", .22), ["drip", at(18, 9), .25], ["grass", at(20, 1), .2], ["paws", m.run, .3], ["fluff", m.shade + .2, .2], ["drip", at(22, 7), .3], ["drip", at(23, 1), .25], ["drip", end(23) + .4, .3], ["drip", end(23) + 1.2, .2],
      ["jingle", at(24, 1) - .15, .34], ["horn", m.stop, .14], ["musicbox", at(27, 5), .16], ...[0, .4, .8, 1.2, 1.6, 2, 2.4, 2.8].map((d) => ["dot", at(27, 5) + d, .15]), ["fridge", m.drop - .4, .3], ["fluff", m.drop + .55, .35], ["clink", at(29, 5), .15], ...m.grow.map((t) => ["snow", t, .35]), ["hop", at(31, 1), .2], ["hop", at(31, 1) + .5, .2], ["hop", at(31, 1) + 1, .2], ["dot", m.point, .25], ["musicbox", m.last, .2], ["jingle", m.last + 2.4, .1]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => { const p = clamp(x); return p * p * (3 - 2 * p); };
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, x, y, more) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (more || ""));
  const places = [[0, "village"], [m.road, "thaw"], [m.meadow, "meadow"], [m.beach, "beach"], [m.view, "view"], [m.inside, "inside"], [m.home, "village"], [m.last, "view"]], where = (t) => (between(t, m.thaw, m.last) ? "village" : places.filter((p) => p[0] <= t).pop()[1]);

  /* ---- Balduin ---- */
  const X = track(400, [[m.road, 60, 0], [m.road + .1, 590, m.hello - m.road - .1], [m.on, 1420, 5.6], [m.meadow, -60, 0], [m.meadow + .1, 500, m.meet - m.meadow], [m.brave, 1420, 5.4], [m.beach, 610, 0], [m.inside, way.TUB[0], 0], [m.home, 400, 0]]);
  const Y = track(642, [[m.road, 654, 0], [m.meadow, 664, 0], [m.beach, 626, 0], [m.inside, way.TUB[1] + 6, 0], [m.home, 642, 0]]);
  const S = track(1, [[m.road, .8, 0], [m.road + .5, .7, m.hello - m.road], [at(12), .62, 3], [m.meadow, .53, 0], [m.meet - 1, .49, 2], [m.brave, .42, 4], [m.beach, .24, 0], [at(21), .21, 4], [at(22, 4), .17, 3], [m.sad, .165, 0], [m.inside, .34, 0], [m.home, .34, 0], [m.grow[0], .5, .35], [m.grow[1], .67, .35], [m.grow[2], .84, .35], [m.grow[3], 1, .4]]);
  const REST = 145, RESTF = 35;
  const b = {
    eyes: track(1, [[at(4), 1.2, .2], [m.card, 1.25, .2], [m.road, 1, 0], [at(16), 1.4, .15], [m.scared, 1.15, 0], [m.brave, 1, .4], [at(19), 1.3, .2], [at(19, 4), .1, .4], [at(20), 1, .3], [at(22, 4), .7, .6], [at(23), .85, .3], [end(23), .1, 1.2], [m.van, .1, 0], [at(24, 1), 1.1, .3], [at(26), 1.2, .2], [m.inside, 1.25, 0], [at(28, 7), 1, .3], [m.home, 1, 0]]),
    tilt: track(0, [[at(1, 7), 6, .4], [at(2, 1), -4, .5], [at(4), -9, .25], [at(4, 3), 8, .4], [end(4), 0, .4], [at(5, 3), 7, .3], [at(6), -8, .2], [at(6, 1), 5, .3], [m.road, 0, 0], [at(9), -6, .3], [at(9, 3), 6, .3], [at(9, 6), -3, .3], [at(10), 3, .3], [at(10, 5), 12, .3], [at(11), -5, .3], [end(11), 0, .3], [m.meet, -10, .4], [at(14), -12, .3], [at(14, 3), -5, .3], [at(14, 6), -12, .3], [at(15), -9, .3], [at(16), -2, .2], [at(16, 2), 9, .3], [m.scared, 8, 0], [m.brave, 0, .5], [at(18, 1), 4, .3], [at(19), -6, .3], [at(19, 2), 5, .3], [at(19, 4), -9, .4], [at(20, 6), 0, .3], [at(21), -8, .3], [at(23), 5, .4], [at(23, 3), -6, .4], [end(23), 10, 1], [at(24, 1), -4, .4], [at(26), 9, .25], [m.inside, 0, 0], [at(29), 5, .3], [at(29, 11), -6, .5], [m.home, 0, 0], [m.thaw, 6, 0], [m.point, -5, .2], [at(32, 2), 5, .3]]),
    lookX: track(.8, [[at(2, 5), 1, .3], [m.road, 1, 0], [at(19), 1, .2], [at(29, 11), .4, .4], [m.home, .8, 0]]), lookY: track(0, [[at(5, 2), .3, .3], [at(10, 5), .9, .3], [at(11), .2, .3], [m.meet, -.9, .3], [m.scared, .3, 0], [m.brave, 0, .3], [at(21), -.7, .3], [at(23), -.2, .3], [at(24, 1), -.2, .3], [m.inside, -.3, 0], [m.home, 0, 0], [m.thaw, .5, 0]]),
    brow: track(.4, [[at(4), 1.8, .2], [at(4, 3), 1, .3], [m.card, 1.8, .2], [m.road, .6, 0], [at(9), 1.4, .3], [at(10, 5), 1.6, .3], [at(11), .8, .3], [m.meadow, .5, 0], [at(14), 1.5, .3], [at(16), 2, .15], [m.brave, .4, .4], [at(19), 1.8, .2], [at(23), 1, .3], [at(24, 1), 1.6, .3], [at(26), 2, .2], [m.inside, 1.6, 0], [m.home, .8, 0], [m.point, 1.4, .2]]),
    worry: track(0, [[at(15, 6), .8, .4], [at(16), 1, .2], [m.scared, 1, 0], [m.brave, -.4, .5], [m.beach, 0, 0], [at(21), .5, .3], [at(23), .3, .3], [m.inside, 0, 0]]),
    smile: track(.7, [[at(4), .1, .2], [end(4), .6, .3], [m.card, 1.2, .3], [m.road, .9, 0], [at(10, 5), .2, .3], [at(11), .9, .3], [at(15, 6), 0, .4], [at(16), -.8, .2], [m.scared, -.7, 0], [m.brave, .5, .6], [m.beach, 1, 0], [at(21), .3, .3], [at(23), .7, .3], [m.van, .5, 0], [at(24, 1), 1, .3], [at(26), .5, .2], [m.inside, .9, 0], [at(29), 1.2, .3], [m.home, 1, 0], [m.point, 1.3, .2]]),
    near: track(REST, [[at(4), 200, .25], [end(4), REST, .5], [at(6), 215, .2], [end(6) + .3, REST, .5], [m.road, 160, 0], [at(16), 205, .2], [m.scared, 200, 0], [m.brave, 155, .5], [at(19), 205, .3], [end(19), REST, .5], [m.van, REST, 0], [at(24, 1), 170, .4], [m.inside, 190, 0], [m.drop + 1, REST, .5], [m.home, REST, 0]]),
    far: track(RESTF, [[at(4, 1), -20, .3], [end(4), RESTF, .5], [at(6), -35, .2], [at(6, 1), -8, .3], [end(6) + .4, RESTF, .5], [m.road, 20, 0], [at(9), -28, .3], [at(9, 4), 4, .3], [end(9), RESTF, .4], [at(14), -30, .3], [end(14), RESTF, .4], [at(16), -25, .2], [m.scared, -20, 0], [m.brave, 15, .5], [at(19), -30, .3], [at(19, 4), -50, .4], [end(19) + .3, RESTF, .5], [at(23, 3), -14, .4], [end(23), RESTF, .8], [at(25), -30, .3], [end(25), RESTF, .5], [m.inside, -10, 0], [m.drop + 1, RESTF, .5], [at(29, 11), -28, .4], [m.home, RESTF, 0], [m.point, -8, .25]]),
    hopping: track(0, [[m.road, 1, 0], [m.hello - .5, 0, .4], [m.on + .1, 1, .3], [m.meadow, 1, 0], [m.meet - .5, 0, .5], [m.brave, 1, .4], [m.beach, 0, 0]]), melt: track(0, [[m.road, .75, 0], [m.beach, 1, 0], [m.inside, 0, 0]])
  };
  const talkTo = [[at(26), at(27)]];                              // he turns to Rosa

  /* ---- the others ---- */
  const N0 = [12, 96], F0 = [20, 94], zero = { x: 0, y: 640, lean: 0, tilt: 0, lookX: 1, lookY: 0, brow: .4, worry: 0, smile: .4, eyes: 1, near: N0, far: F0 };
  const act = (keys) => Object.fromEntries(Object.entries(zero).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const rosa = act({
    x: [700, [[m.morning, 1010, 0], [m.morning + .4, 560, 2.2], [m.beach, 300, 0], [m.inside, 492, 0]]], y: [650, [[m.beach, 640, 0], [m.inside, 660, 0]]],
    tilt: [0, [[at(2, 6), 9, .5], [at(3), -5, .3], [at(3, 2), 5, .3], [at(4), -3, .3], [m.show, 4, .3], [m.morning + 1.6, -7, .3], [at(7, 7), 13, .4], [at(7, 11), -4, .5], [m.inside, 12, 0], [m.drop + 1.2, -3, .5], [at(29), 6, .4]]], lean: [0, [[m.show, 3, .3], [at(7, 7), 12, .4], [at(7, 11), 0, .5], [m.inside, 8, 0], [m.drop + 1.1, 0, .5]]],
    lookX: [1, [[at(2, 7), .6, .3]]], lookY: [0, [[at(2, 7), .7, .3], [at(3), -.5, .4], [m.show, .2, .3], [at(7, 7), .9, .3], [at(7, 11), 0, .4], [m.inside, .8, 0], [at(29, 7), 0, .4]]], brow: [.3, [[at(2, 7), 0, .3], [at(3), 1, .3], [at(4), 1.6, .3], [m.show, 1.2, .3], [m.morning + 1.6, 1.9, .2], [m.inside, .8, 0]]],
    worry: [0, [[at(2, 7), .8, .3], [m.show, 0, .3], [m.morning + 1.6, 1, .3], [m.inside, .2, 0], [m.drop + 1.2, 0, .3]]], smile: [.2, [[at(2, 7), -.6, .3], [at(3), .1, .3], [at(4), .9, .3], [m.morning + 1.6, -.6, .2], [m.inside, .5, 0], [m.drop + 1.2, 1.2, .4]]],
    far: [F0, [[at(3), [60, -20], .3], [end(3), F0, .4], [m.show, [84, -4], .4], [at(6), F0, .5], [m.morning + 1.6, [46, -40], .3], [at(7, 7), [70, 40], .4], [at(7, 11), F0, .5], [m.inside, [98, 10], 0], [m.drop + .2, [102, 32], .4], [m.drop + 1.2, F0, .5]]], near: [N0, [[at(2, 7), [40, 44], .4], [end(3), N0, .4], [m.inside, [80, 40], 0], [m.drop + .2, [92, 50], .4], [m.drop + 1.2, N0, .5]]]
  });
  const pia = act({
    x: [1010, [[m.run, 742, .9]]], y: [640, []], lean: [0, [[at(20), 7, .3], [m.sees, 0, .3], [m.run, 10, .2], [m.run + .9, 9, .3], [m.van, 4, .3]]], tilt: [6, [[at(20, 2), 10, .4], [m.sees, -8, .25], [at(20, 9), 6, .4], [m.run + .8, 12, .3], [at(21, 3), 5, .3], [at(21, 7), 14, .3], [at(22, 5), 9, .4], [at(23), 13, .4], [m.sad, 17, .5], [at(24, 1), -12, .3], [at(25), -4, .3], [at(26), 10, .3]]],
    lookY: [.6, [[m.sees, .7, .2], [m.run, .9, .3], [at(24, 1), -.3, .3], [at(26), .8, .3]]], brow: [.4, [[m.sees, 1.9, .2], [at(21), 1.7, .2], [at(24, 1), 1.9, .2]]], worry: [0, [[at(20, 10), .3, .2], [at(21), 1, .2], [at(24, 1), 0, .3]]], smile: [.7, [[at(21), -.5, .2], [at(24, 1), .9, .3]]], eyes: [1, [[m.sees, 1.2, .2], [at(23), 1, .3]]],
    near: [N0, [[at(20), [60, 60], .3], [m.sees, N0, .4], [at(21, 3), [50, 30], .3], [m.shade, N0, .4]]], far: [[70, 40], [[at(20, 3), [86, 20], .3], [at(20, 5), [70, 44], .3], [m.sees, [50, -10], .3], [m.run, F0, .3], [at(21, 7), [40, -86], .35], [m.shade - .1, [52, -88], .3], [m.shade + .25, [100, 4], .5]]]
  });
  const asks = { mole: { eyes: track(1, [[m.up + 1, 1, 0]]), tilt: track(0, [[at(10), -10, .3], [at(10, 1), 4, .3], [at(10, 3), -6, .3], [at(10, 5), 10, .3], [at(11), 2, .4]]) }, stork: { eyes: track(1, []), tilt: track(6, [[m.meet, 14, .4], [at(15), 0, .3], [at(15, 1), -8, .3], [at(15, 4), 6, .3], [at(15, 6), 18, .3], [at(15, 11), 10, .3], [at(15, 14), 22, .3], [at(16, 1), 14, .4]]) } };
  const rise = track(0, [[m.up, 1.08, .4], [m.up + .4, 1, .2]]), nod = track(4, [[m.meet, 16, .5], [at(15, 1), 2, .4], [at(15, 6), 20, .4], [at(16), 14, .4]]), arm = track(-20, [[at(10), -8, .2], [at(10, 1), -30, .25], [at(10, 2), -12, .3]]);

  /* ---- the camera ---- */
  const camera = track([700, 380, 1.03], [
    [.3, [400, 420, 1.45], 3.4], [at(1, 9), [400, 420, 1.55], 1.8], [at(2), [700, 420, 1.2], 1.2], [at(2, 6), [760, 430, 1.4], 1.6], [at(3) - .12, [690, 470, 1.9], 0], [at(4) - .12, [420, 400, 1.8], 0], [at(5) - .12, [540, 440, 1.5], 0], [at(6) - .1, [440, 410, 1.65], .5], [m.morning, [640, 400, 1.08], 0], [at(7, 7), [440, 480, 1.4], 1.6], [at(7, 10), [700, 460, 1.25], 1.4],
    [m.road, [420, 420, 1.22], 0], [m.road + .5, [660, 430, 1.22], 3], [at(8, 6), [640, 480, 1.4], 2], [m.hello, [720, 500, 1.65], .7], [at(10) - .12, [800, 520, 1.95], 0], [at(10, 5), [640, 520, 1.8], .5], [at(11) - .12, [600, 510, 2.1], 0], [m.on, [640, 500, 1.35], .6], [at(12, 6), [560, 520, 1.45], 2.4],
    [m.meadow, [520, 400, 1.12], 0], [m.meadow + .4, [560, 480, 1.4], m.meet - m.meadow], [m.meet, [640, 490, 1.6], .8], [at(14) - .12, [540, 540, 2.1], 0], [at(15) - .12, [680, 470, 1.8], 0], [at(15, 8), [610, 500, 1.8], 1.4], [at(16) - .12, [520, 560, 2.5], 0], [m.scared, [560, 520, 1.7], 0], [m.scared + .4, [510, 560, 2.2], 2], [m.brave, [760, 470, 1.25], 2.6],
    [m.beach, [700, 340, 1.04], 0], [at(18, 4), [640, 540, 2.3], 2.6], [at(19) - .12, [620, 570, 3.1], 0], [at(19, 4), [660, 500, 1.8], 1.2], [at(20) - .1, [880, 500, 1.6], .5], [m.sees, [780, 510, 1.65], .7], [m.run + .3, [680, 540, 2], .7], [at(22), [670, 530, 2], .6], [at(23) - .12, [630, 580, 3], 0], [at(23, 2), [650, 530, 2.05], 1.2], [m.sad, [650, 540, 2.05], 3], [m.van, [480, 400, 1.15], 0], [m.van + .3, [420, 420, 1.3], 2],
    [m.there, [330, 440, 1.7], 0], [at(25, 2), [430, 470, 1.6], 1.8], [at(26) - .12, [660, 540, 2.05], 0], [m.view, [400, 280, 1.5], 0], [at(27, 5), [640, 400, 1.12], 2.4], [at(27, 8), [640, 360, 1], 2], [m.inside, [600, 470, 1.35], 0], [m.drop + .8, [640, 500, 1.8], 1], [at(29), [700, 420, 1.4], 1.4], [at(29, 7), [740, 380, 1.25], 2.4],
    [m.home, [560, 420, 1.2], 0], [at(30, 6), [460, 420, 1.35], 1.2], [m.thaw, [640, 440, 1.2], 0], [at(31, 1), [560, 460, 1.4], 1.4], [at(32) - .1, [470, 440, 1.5], .4], [m.point + .8, [700, 440, 1.2], 1.4], [m.last, [360, 270, 1.6], 0], [m.last + .4, [640, 360, 1], 4.5]
  ]);
  const cuts = [m.morning, m.road, m.meadow, m.scared, m.beach, m.van, m.view, m.inside, m.home, m.thaw, m.last], cut = track(0, cuts.flatMap((c) => [[c - .16, 1, .15], [c + .02, 0, .28]]));
  const photo = track(0, [[m.card, 1, .4], [end(5) + .35, 0, .3]]), log = track(0, [[at(8, 6) - .2, 1, .3], [end(8) + .4, 0, .3], [at(13, 1), 1, .3], [end(13), 0, .3], [at(18, 5), 1, .3], [end(18) + .1, 0, .3], [at(30, 6) - .2, 1, .3], [end(30) + .5, 0, .3]]);
  const today = (t) => (t < m.meadow ? (t < at(8, 9) ? 0 : 1) : t < m.beach ? (t < at(13, 6) ? 2 : 3) : t < m.home ? 4 : 4 - m.grow.filter((x) => t >= x).length);
  /* He passes these places, and flowers come up behind him. */
  const passing = (list, t0, t1, off, wait) => list.map((x) => { for (let t = t0; t < t1; t += .02) if (X(t) >= x + off) return t + wait; return t1 + 99; });
  const beds = [[80, 160, 232, 310, 384, 456, 520, 690, 770, 850, 930, 1010, 1100, 1180, 1250], [40, 110, 178, 250, 316, 380, 436, 600, 680, 760, 850, 930, 1010, 1100, 1190]];
  const came = [passing(beds[0], m.road, m.meadow, 90, 0).map((t, i) => (i < 7 ? Math.max(t, at(12, 1) + i * .17) : t + .3)), passing(beds[1], m.meadow, m.beach, 60, .5)], SANDY = [380, 418, 452, 488, 522, 552];
  const labels = [
    { at: at(1, 5) - .1, text: "der Schneemann", x: 560, y: 330, up: true, until: 1.3 }, { at: at(2, 4), text: "der Eiswagen", x: 870, y: 372, up: true, until: 1.4 }, { at: at(7, 11), text: "die Spur", x: 720, y: 660, up: true, until: 1.4 }, { at: at(12, 7), text: "die Blumen", x: 330, y: 600, up: true, until: 1.5 }
  ];

  const poseB = snowmanPuppet(svg, "Balduin"), small = SMALL.map(([k]) => snowmanPuppet(svg, k)), poseR = toonPuppet(svg, "Rosa", LOOKS.Rosa), poseP = toonPuppet(svg, "Pia", LOOKS.Pia), poseM = molePuppet(svg), poseS = storkPuppet(svg), alive = way.alive(n, api.calm);
  const node = (k) => svg.querySelector('[data-toon="' + k + '"]'), balduin = node("Balduin"), kids = SMALL.map(([k]) => node(k)), blooms = [...n.blooms.children], many = [...n.many.children];
  const plant = (e, x, y, s) => { e.style.display = s > .02 ? "" : "none"; if (s > .02) e.setAttribute("transform", "translate(" + f(x) + "," + f(y) + ") scale(" + f(s) + ")"); };
  const boing = (x) => { const p = clamp(x); return p >= 1 ? 1 : 1 - Math.pow(1 - p, 3) + Math.sin(p * Math.PI) * .22; };

  return function render(t) {
    const quiet = api.calm ? cuts.concat(0).filter((c) => c <= t).pop() + .01 : t, place = where(t), v = place === "village";
    const [cx, cy, z] = camera(quiet), hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    const vanX = track(-330, [[m.van + .1, 236, m.stop - m.van + .2]])(t), driving = between(t, m.van, m.stop + .3);
    alive(t, { place, snow: v ? (t >= m.thaw ? 0 : 1) : 0, night: 0, wheels: driving ? vanX * 2 : 0, lid: v && t < m.thaw ? 1 : 0, driver: driving || between(t, m.stop, m.view) ? 1 : 0 });

    /* the van */
    show("van", v || (place === "beach" && t >= m.van)); if (v) put("van", 880, 632); else put("van", vanX, 452 - (driving ? Math.abs(Math.sin(t * 9)) * 2 : 0), " scale(.8)");
    const slide = v && between(t, m.morning, m.road); show("trail", slide); if (slide) ["slide", "slide2"].forEach((k) => n[k].setAttribute("d", "M400,640Q560,680 760,668T1340,680"));

    /* Balduin */
    const gone = (v && between(t, m.morning, m.road)) || place === "view" || (place === "inside" && t < m.drop - .3); balduin.style.display = gone ? "none" : "";
    if (!gone) {
      const size = S(t), p = api.life("Balduin", { ...b, x: X, y: Y }, t), h = b.hopping(t), ph = (t * 1.75) % 1, air = Math.sin(clamp(ph / .7) * Math.PI);
      p.y = Y(t); p.size = size; p.gear = 1 + (1 - Math.min(1, size / .9)) * .34; p.dir = 1; p.time = t; p.hop = h * air * 46; p.squash = h * (ph > .7 ? Math.sin((ph - .7) / .3 * Math.PI) * .1 : 0); p.lean = h * 5;
      if (place === "beach") p.near = Math.max(REST, p.near);
      if (v && t >= m.home) m.grow.forEach((q) => { const a = (t - q) / .5; if (a > 0 && a < 1) p.squash = -Math.sin(a * Math.PI) * .09; });
      if (talkTo.some(([a, c]) => between(t, a - .3, c))) p.dir = -1;
      if (between(t, at(4) - .2, at(4, 3))) p.lookX = 1;
      if (place === "inside") { const q = clamp((t - m.drop + .3) / .8); p.y = lerp(430, way.TUB[1] + 8, q * q); p.dir = 1; }
      if (between(t, m.scared, m.brave)) p.x += Math.sin(t * 40) * 1.2;
      poseB(p);
    }

    /* Rosa: in the village, at the beach in her van, and behind the counter */
    const rs = (v && t < m.road) || place === "inside"; show("rosa", rs); let hand = null;
    if (rs) {
      const p = api.life("Rosa", rosa, t), sp = (rosa.x(t + .04) - rosa.x(t - .04)) / .08; p.dir = v ? -1 : 1; p.hat = v ? 1 : 0; p.scarf = 0; p.step = Math.abs(sp) > 5 && Math.abs(sp) < 3000 ? Math.min(1, Math.abs(sp) / 170) : 0; p.stride = rosa.x(t) * .045; p.hop = 0;
      if (between(t, at(7, 11), m.road)) p.dir = 1; hand = poseR(p);
    }
    const pic = v && between(t, m.show + .15, at(6) + .2); show("photo", pic); if (pic && hand) put("photo", hand.far[0] - 26, hand.far[1] - 26, " rotate(-6)");
    const shown = photo(t); show("bigPhoto", shown > .01); n.bigPhoto.setAttribute("opacity", f(shown)); put("bigPhoto", 850, 350, " rotate(" + f(4 - shown) + ") scale(" + f(1.9 * (.85 + .15 * shown)) + ")");

    /* the mole and the stork */
    show("mole", place === "thaw"); if (place === "thaw") { const p = api.life("Maulwurf", { ...asks.mole, y: () => 0 }, t); poseM({ x: 830, y: 640, dir: -1, size: 1.02, rise: rise(t), tilt: p.tilt, eyes: p.eyes, mouth: p.mouth, arm: between(t, at(10) - .1, at(10, 5)) ? arm(t) : null }); }
    show("stork", place === "meadow"); if (place === "meadow") { const p = api.life("Storch", { ...asks.stork, y: () => 0 }, t), rattle = between(t, at(13, 16) - .1, at(13, 16) + .8) || between(t, end(15) + .05, end(15) + .8); poseS({ x: 830, y: 656, dir: -1, size: .98, tilt: p.tilt, nod: nod(t), eyes: p.eyes, brow: t > at(15, 6) ? 1.4 : .4, mouth: rattle ? [Math.abs(Math.sin(t * 25)) * .8] : p.mouth, wing: between(t, at(15), at(15, 5)) ? 16 + Math.sin(t * 3) * 6 : 0, up: t < m.meet ? 1 : 0 }); }

    /* Pia */
    const ps = place === "beach"; show("pia", ps); const off = t >= at(21, 7) + .3; show("strawOn", !off); show("straw", ps && off);
    if (ps) { const p = api.life("Pia", pia, t), run = between(t, m.run, m.run + .85); p.dir = t >= m.van && t < at(26) - .1 ? -1 : -1; p.step = run ? 1 : 0; p.stride = t * 11; p.hat = 0; p.scarf = 0; p.hop = between(t, at(24, 6), at(24, 6) + .5) ? Math.sin((t - at(24, 6)) / .5 * Math.PI) * 26 : 0; const q = poseP(p); if (off) put("straw", q.far[0] - 40, q.far[1] + 2, " rotate(" + f(-4 + Math.sin(t * 2) * 2) + ") scale(.82)"); }

    /* flowers */
    const road = place === "thaw" ? 0 : place === "meadow" ? 1 : -1; show("blooms", road >= 0 || ps || (v && t >= m.thaw));
    blooms.forEach((e, i) => {
      if (road >= 0) { const s = boing((t - came[road][i]) / .55); plant(e, beds[road][i], [652, 662][road] + (i % 3) * 9 - 6, t < came[road][i] ? 0 : s * (1 + (i % 3) * .14)); }
      else if (ps) { if (i < SANDY.length) plant(e, SANDY[i], 640 - (i % 2) * 14 - (5 - i) * 7, .62); else plant(e, 0, 0, 0); }
      else plant(e, 545 + i * 52, 668 + Math.sin(i * 1.3) * 9, 1.15 + (i % 3) * .1);
    });
    const vw = place === "view"; show("many", vw); if (vw) { const go = t < m.inside ? clamp((t - at(27, 5)) / (end(27) - at(27, 5) + .1)) : 1; many.forEach((e, i) => { const q = (i + .5) / 64, [fx, fy, s] = way.wayAt(q); plant(e, fx + (i % 2 ? 7 : -7) * s, fy + (i % 2 ? 5 : -3), t < m.inside ? boing((go - q * .92) / .07) * s * .85 * (go > q * .92 ? 1 : 0) : s * .85); }); }
    show("tinyVan", vw && t < m.inside); if (vw) put("tinyVan", 1150, 612, " scale(.22)");

    /* three who ask, and who set off */
    kids.forEach((e, i) => {
      const here = v && t >= m.thaw, gone2 = vw && t >= m.last; e.style.display = here || gone2 ? "" : "none"; if (!here && !gone2) return;
      const j = at(31, 1) + i * .5, a = (t - j) / .5, p = { dir: here ? 1 : 1, eyes: Math.abs(Math.sin(t * .8 + i * 2)) < .04 ? 0 : 1, lookX: 1, lookY: here ? -.5 : 0, brow: 1, smile: .9, mouth: [0, 0, 0], tilt: Math.sin(t * 1.6 + i) * 4, near: 145, far: 30, hop: a > 0 && a < 1 ? Math.sin(a * Math.PI) * 60 : 0 };
      if (here) { p.x = [90, 180, 262][i] - Math.max(0, 1 - smooth((t - m.thaw) / 1.3)) * 190; p.y = 668 + (i % 2) * 12; p.size = [.4, .34, .46][i]; if (t - m.thaw < 1.3) p.hop = Math.abs(Math.sin((t - m.thaw) * 6 + i)) * 40; if (i === 2 && t > at(31, 5) - .05) p.mouth = [Math.abs(Math.sin(t * 9)) * .5 * (t < end(31) ? 1 : 0), 0, 0]; if (t > m.point) { p.far = -30; p.near = 210; } }
      else { const q = .06 + i * .045 + (t - m.last) * .035, [wx, wy, s] = way.wayAt(q); p.x = wx; p.y = wy + 4; p.size = .13 + s * .08; p.hop = Math.abs(Math.sin(t * 5 + i)) * 44; p.dir = way.wayAt(q + .01)[0] >= wx ? 1 : -1; }
      small[i](p);
    });

    /* laid over the picture */
    const k = log(t); show("log", k > .01); n.log.setAttribute("opacity", f(k)); put("log", 252, 96, " scale(" + f(1.1 + .1 * k) + ")"); const d = today(t); SIZES.forEach((_, i) => show("day" + i, i === d));
    const white = cut(t); show("cut", white > .01); n.cut.setAttribute("opacity", f(white));
    const l = labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
