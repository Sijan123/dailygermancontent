/*
 * Der Igel im Nachtbus.
 *
 * Three stops, three leaves, three times "Nicht hier." The hat has been lying at
 * the front since the second line, and the leaves turn it into a bed.
 */

import { toon, toonPuppet, hedgehog, hedgehogPuppet, leafShape, LEAVES } from "../../engine/toons.js";
import { track } from "../../engine/timeline.js";
import * as place from "../../engine/places/nightbus.js";

export const gaps = { 1: 2.7, 2: .6, 3: .7, 4: .7, 5: .5, 6: .6, 7: .7, 8: 2.8, 9: .9, 10: .7, 11: 1.3, 12: .8, 13: .7, 14: .8, 15: .8, 16: 2.1, 17: 2.8, 18: .9, 19: .6, 20: .8, 21: .9, 22: .6, 23: 2.7, 24: .8, 25: .8, 26: .6, 27: 1.1, 28: 2.2, 29: 1.6, 30: .9, 31: .8 };
export const tail = 5.2;
export const extras = [];
export const words = [
  ["der Igel", "hedgehog"], ["der Fahrgast", "passenger"], ["die Haltestelle", "bus stop"], ["die Fahrkarte", "ticket"], ["das Blatt, die Blätter", "leaf, leaves"],
  ["die Spur, die Spuren", "track, tracks"], ["einsteigen, aussteigen", "to get on, to get off"], ["noch kein Bett", "no bed yet"], ["Vielleicht kann ich Ihnen helfen.", "Maybe I can help you."]
];

const OSKAR = { size: 1, skin: "#eabf98", blush: "#d97b62", hair: "#d8d4cc", style: "short", coat: "#3f5f8f", dark: "#2a4066", lit: "#7896c4", trim: "#e8c35c",
                trousers: "#39405a", boots: "#3a2d2a", hand: "#eabf98", scarf: "#c4472f", hat: "#3f5f8f", hatDark: "#2a4066", cap: "#3f5f8f", moustache: "#e9e4da" };
const HATX = 1050, SHELF = 479;

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
const HOLES = [-150, -75, 0, 75, 150];
const TICKET = '<g data-s="card"><rect x="-292" y="-152" width="596" height="320" rx="16" fill="#0a1026" opacity=".4"/><path d="M-300,-160H300V-34A34,34 0 0 0 300,34V160H-300V34A34,34 0 0 0 -300,-34Z" fill="#fff3cf"/><path d="M-280,-142H280V-86H-280Z" fill="#c4472f"/>' +
  '<text x="-256" y="-101" font-size="38" fill="#fff" ' + FONT + '>Fahrkarte</text><text x="256" y="-101" font-size="38" fill="#fff" text-anchor="end" ' + FONT + '>N7</text><text y="-28" font-size="31" text-anchor="middle" fill="#5a3a24" ' + FONT + '>1 Igel</text>' +
  HOLES.map((x, i) => '<circle cx="' + x + '" cy="56" r="29" fill="none" stroke="#c9a35c" stroke-width="4" stroke-dasharray="6 7"/><g data-s="hole' + i + '"><circle cx="' + x + '" cy="56" r="26" fill="#141b28"/><path d="M' + (x - 24) + ',48A26,26 0 0 1 ' + (x + 24) + ',48" fill="none" stroke="#b99a5a" stroke-width="5"/></g>').join("") + '<path d="M-262,126H262" stroke="#c9a35c" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/></g>';
const NIGHT = '<g data-s="night" transform="translate(640,74)"><rect x="-172" y="-34" width="344" height="68" rx="16" fill="#1a2140" stroke="#ffd27c" stroke-width="4"/><path d="M-128,-20A22,22 0 1 0 -110,12A18,18 0 1 1 -128,-20Z" fill="#ffd27c"/><text data-s="nightname" x="22" y="12" font-size="33" text-anchor="middle" fill="#fff" ' + FONT + '></text></g>';
const LAMP = '<g data-s="lantern"><circle cy="22" r="230" fill="url(#nbGlow)"/><path d="M-10,6Q0,-12 10,6" fill="none" stroke="#3a3028" stroke-width="4"/><path d="M-13,8H13L16,40H-16Z" fill="#fff0b8" stroke="#3a3028" stroke-width="4" stroke-linejoin="round"/><circle cy="24" r="8" fill="#ff9d2e"/></g>';
const loose = (key, tone) => '<g data-s="' + key + '">' + leafShape(LEAVES[tone]) + '</g>';

export function draw() {
  return '<defs>' + place.PAINT + '</defs><g data-s="world">' + place.BEHIND + '<g data-s="prints" fill="#7486b8"></g>' + place.WHEEL +
      '<g data-s="oskar">' + toon("Oskar", OSKAR) + '</g>' + place.FRONT + '<g data-s="hat">' + place.HAT + '</g><g data-s="nestBack">' + place.NEST_BACK + '</g>' + loose("bed1", "yellow") + loose("bed2", "red") + loose("bed3", "brown") +
      '<g data-s="igel">' + hedgehog() + '</g><g data-s="nestFront">' + place.NEST_FRONT + '</g>' + place.BENCH_SNOW + loose("red", "red") + loose("yellow", "yellow") + loose("brown", "brown") + '<g data-s="puff" fill="#fff"><circle r="10"/><circle cx="13" cy="-6" r="7"/></g>' + LAMP + place.FALLING +
      '<g data-s="zzz" fill="#fff" stroke="#24325c" stroke-width="5" paint-order="stroke" ' + FONT + '><text font-size="30">Z</text><text font-size="24">z</text><text font-size="20">z</text></g><g data-s="label"></g></g>' + place.EDGE + '<rect data-s="dim" width="1280" height="720" fill="#0a1026"/>' + TICKET + NIGHT +
    '<rect data-s="cut" width="1280" height="720" fill="#0a1026"/>';
}

/** Where we are, in order: [from, place, weather]. */
function plan(T) {
  const at = T.at, end = T.end;
  return [[0, "drive"], [at(2) - .3, "bus"], [at(3) - .35, "home"], [at(4) - .35, "bus"], [at(8) - 1, "play"], [at(11) - .5, "drive"], [at(11, 6) - .1, "station"], [at(14) - .45, "drive"], [at(14, 6) - .1, "pond"],
    [at(16) - .45, "bus"], [at(17) - 1, "home", "snow"], [at(20) - .4, "play", "snow"], [at(23, 8) - .35, "drive", "snow"], [at(24) - .4, "bus", "snow"], [at(28) - .6, "drive", "snow"], [at(28, 7) - .25, "bus", "snow"],
    [at(29) - .8, "bus", "spring"], [end(31) + 1.1, "drive", "spring"]];
}

/** What you hear besides the voices. */
export const sounds = (T) => {
  const at = T.at, end = T.end, steps = (name, from, to, every, volume) => { const l = []; for (let t = from; t < to; t += every) l.push([name, t, volume]); return l; };
  const p = plan(T), beds = [];
  p.forEach(([from, where, sky], i) => {
    const to = i + 1 < p.length ? p[i + 1][0] : T.duration, add = (k, v, a = from, b = to) => beds.push([k, a, b, v]);
    if (where === "drive") { add("engine", .3); add(sky === "spring" ? "birds" : "wind", sky === "spring" ? .22 : .06); }
    else if (where === "bus") add("engine", .17);
    else if (where === "pond") { add("rain", .3); }
    else if (where === "station") add("wind", .34);
    else if (sky === "snow") add("wind", .16);
    else add("night", .26);
  });
  beds.push(["birds", at(29) - .8, end(31) + 1.1, .16]);
  return { beds, cues: [["busdoor", at(3, 9) - .1, .3], ["paper", at(5, 2), .25], ["punch", at(5, 10), .5], ["busdoor", at(8) - .7, .35], ["paws", at(8, 2) + .4, .35], ["paws", at(8, 5), .3], ["bark", at(8, 8) + .1, .3], ["bark", end(8) + .1, .4], ["bark", end(8) + .45, .35],
    ["paws", at(10) + .1, .3], ["grass", at(10, 5), .35], ["paws", at(10, 7), .3], ["busdoor", end(10) + .25, .3], ["paws", at(11, 6) + .1, .25], ["grass", at(13, 5), .35], ["punch", at(13, 12), .5], ["paws", at(14, 9), .25], ["grass", end(15) + .75, .35],
    ["busdoor", at(17, 6), .3], ...steps("snow", at(18) - .75, at(18) + .3, .4, .3), ...steps("snow", at(19, 4), at(19, 9), .42, .3), ...steps("snow", at(20) - .3, at(20, 4), .42, .28), ...steps("snow", at(23) - .3, at(23, 7), .42, .28), ["busdoor", at(23, 7), .3],
    ["paper", at(24, 5), .25], ["grass", at(24, 8) + .4, .35], ["grass", at(24, 10) + .4, .35], ["grass", at(24, 11) + .4, .35], ["paws", at(26, 2) + .5, .35], ...steps("grass", at(26, 7), at(26, 7) + 1.6, .5, .3), ["purr", end(27) + .7, .3], ["purr", at(28, 8), .25], ["purr", end(28) + .1, .3],
    ["paper", at(29, 8), .25], ["punch", end(29) + .25, .5], ["paws", end(31) + .2, .2]] };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);
  const between = (t, a, b) => t >= a && t < b;
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const put = (key, [a, b], more) => n[key].setAttribute("transform", "translate(" + f(a) + "," + f(b) + ")" + (more || ""));
  const places = plan(T), now = (t) => places.filter((p) => p[0] <= t).pop();
  const start = (i) => places[i][0];
  const [BUS1, HOME1, BUS2, PLAY1, , STATION, , POND, BUS3, HOME2, PLAY2, DRIVE4, BUS4, DRIVE5, BUS5, BUS6, DRIVE6] = places.slice(1).map((p) => p[0]);

  /* the hedgehog */
  const seat = [340, 516], floor = [610, 650], step = [DOORX(), 552], shelf = [1196, SHELF], nest = [HATX, 443];
  function DOORX() { return place.DOOR; }
  const out1 = at(8, 2), in1 = at(10, 7) + .1, leaf3 = end(15) + .75, climb = at(26, 2), spin = at(26, 7) - .05;
  const igel = {
    x: track(860, [[BUS2, floor[0], 0], [at(7) - .35, seat[0], 0], [PLAY1, step[0], 0], [out1, 430, .45], [out1 + .5, 800, 1.3], [at(8, 8) + .2, 720, .3], [at(10) + .05, 704, .5], [in1, 440, 1], [in1 + 1.05, step[0], .35],
      [STATION, 560, 0], [STATION + .05, 740, 1.2], [at(13, 5), 700, .5], [POND, 560, 0], [POND + .05, 730, 1.2], [end(15) + .3, 716, .4], [BUS3, seat[0], 0], [HOME2, 1500, 0], [PLAY2, 1040, 0], [BUS4, shelf[0], 0], [climb, nest[0], .7], [DRIVE6, nest[0], 0]]),
    y: track(664, [[BUS2, floor[1], 0], [at(7) - .35, seat[1], 0], [PLAY1, step[1], 0], [out1, 668, .45], [in1 + 1.05, step[1], .35], [STATION, 672, 0], [BUS3, seat[1], 0], [HOME2, 668, 0], [PLAY2, 666, 0], [BUS4, shelf[1], 0], [climb, nest[1], .7]]),
    size: track(1, [[at(7) - .35, 1.05, 0], [PLAY1, 1, 0], [BUS3, 1.05, 0], [PLAY2, .68, 0], [BUS4, .82, 0], [DRIVE6, .82, 0]]),
    step: track(0, [[out1 + .5, .9, .1], [out1 + 1.7, 0, .2], [at(10) + .05, .8, .1], [at(10) + .5, 0, .1], [in1, .9, .1], [in1 + 1, 0, .1], [STATION, .8, 0], [STATION + 1.1, 0, .2], [at(13, 5), .6, .1], [at(13, 5) + .4, 0, .1], [POND, .8, 0], [POND + 1.1, 0, .2], [end(15) + .3, .7, .1], [end(15) + .7, 0, .1]]),
    lean: track(0, [[at(8, 8) + .1, -9, .15], [at(9), 0, .4], [at(10, 3), 14, .3], [at(10, 6), 0, .3], [at(11, 10), 9, .5], [at(13, 5), 0, .3], [end(15) + .5, 14, .25], [end(15) + 1, 0, .3], [at(16, 1), 0, .3]]),
    tilt: track(0, [[at(4), -16, .4], [at(5, 6), -8, .4], [at(6), -16, .3], [at(7), 0, .1], [at(7, 5), -9, .5], [PLAY1, 0, 0], [at(8, 8), -14, .15], [at(9), 8, .4], [at(10, 3), 14, .3], [at(10, 7), 0, .3], [at(11, 10), 12, .4], [at(12), 6, .3], [at(13, 3), -10, .3], [at(13, 7), 0, .3], [at(14, 9), -10, .3], [at(14, 12), 14, .4], [at(15), 6, .3], [end(15) + .5, 14, .2], [BUS3, 12, 0], [at(16, 4), -10, .4], [PLAY2, 14, 0], [at(21), -4, .4], [at(21, 3), 10, .5], [at(22), -12, .4], [PLAY2 + 60, 0, 0], [BUS4, 6, 0], [at(25), -10, .3], [at(26), 8, .3], [spin, 0, .2], [at(27), -6, .4], [end(27) + .4, 13, .8], [at(29, 2), -4, .5], [at(30), -12, .3], [at(31), -3, .4], [at(31, 3), 6, .3]]),
    eyes: track(1, [[end(27) + .4, 0, .5], [at(29, 2), 1, .3]]),
    brow: track(.3, [[at(4), 1, .3], [at(7), .5, .3], [at(8, 8), 2, .1], [at(9), .2, .3], [at(13, 3), 1.4, .2], [at(14, 9), 1, .2], [at(16), .2, .3], [at(25), 1.4, .3], [at(27), .6, .4], [at(29, 2), 1.3, .3]]),
    worry: track(0, [[at(8, 8), 1, .1], [at(9), .5, .3], [at(10, 5), 0, .3], [at(11, 11), .8, .3], [at(13, 5), .1, .3], [at(14, 9), .8, .3], [BUS3, .8, 0], [PLAY2, 1, 0], [at(22, 3), .3, .4], [BUS4, 0, 0]]),
    smile: track(.5, [[at(5), 1, .3], [at(7), .5, .3], [at(8, 8), -.6, .1], [at(10, 5), .3, .3], [at(11, 10), -.7, .3], [at(13, 5), .3, .3], [at(14, 9), -.7, .3], [PLAY2, -.9, 0], [at(22, 4), .2, .4], [BUS4, .6, 0], [at(27), 1.2, .3]]),
    arm: track(0, [[at(5) - .1, -22, .3], [at(6), 0, .4], [at(24, 7), -25, .3], [end(24), 0, .4]]),
    cold: track(0, [[at(11, 10), 1, .4], [at(14) - .5, 0, 0], [at(14, 11), .7, .3], [BUS3, 0, 0], [PLAY2, 1, 0], [at(23) - .5, 0, .5]]),
    hop: track(0, [[out1, 34, .2], [out1 + .2, 0, .2], [at(8, 8) + .08, 30, .12], [at(8, 8) + .22, 0, .16], [in1 + 1.05, 30, .17], [in1 + 1.22, 0, .17], [at(14, 9) + .1, 22, .13], [at(14, 9) + .25, 0, .15], [climb, 70, .35], [climb + .35, 0, .35]])
  };
  const igelTurned = [[BUS2, BUS2 + .01], [in1 - .1, STATION], [at(13, 4), at(13, 6)], [at(10), in1], [end(15) + .3, end(15) + .8], [BUS4, climb + .4], [PLAY2, at(23)], [at(29) + .1, T.duration]];
  // when each leaf lands on its back, and when it goes into the hat
  const got = { red: at(10, 5) + .15, yellow: at(13, 5) + .1, brown: leaf3 + .2 }, give = { yellow: at(24, 8), red: at(24, 10), brown: at(24, 11) };
  const flight = {
    red: track([540, 692], [[got.red - .5, [746, 596], .5]]),
    yellow: track([1330, 430], [[at(13, 2), [1040, 500], .8], [at(13, 3) + .1, [742, 624], got.yellow - at(13, 3) - .1]]),
    brown: track([640, 692], [[got.brown - .4, [742, 572], .4]])
  };

  /* Oskar */
  const cabX = 836, cabY = 706, walkOut = at(18) - .75, look = at(19, 4), found = at(20) - .3, carry = at(23) - .3;
  const oskar = {
    x: track(cabX, [[HOME2, 400, 0], [walkOut, 640, 1.1], [look, 850, 1.7], [PLAY2, 560, 0], [found, 756, 1.9], [carry, 400, at(23, 7) - carry], [BUS4, cabX, 0]]),
    y: track(cabY, [[HOME2, 690, 0], [BUS4, cabY, 0]]),
    step: track(0, [[walkOut, .8, .1], [walkOut + 1, 0, .2], [look, .8, .1], [look + 1.5, 0, .2], [PLAY2, .8, 0], [found + 1.7, 0, .2], [carry, .75, .1], [at(23, 7), 0, .1], [BUS4, 0, 0]]),
    lean: track(3, [[at(4) - .3, 6, 0], [at(5, 6), 11, .3], [at(6), 5, .3], [BUS3, 0, 0], [at(16), 6, .4], [HOME2, 0, 0], [at(18, 4), -3, .2], [at(18, 6), 3, .2], [at(19, 9), 11, .4], [PLAY2, 6, 0], [at(20, 7), 13, .5], [at(22), 9, .3], [at(22, 2), 14, .4], [carry - .1, -4, .4], [BUS4, 3, 0], [at(24, 1), 11, .5], [at(24, 6), 4, .5], [at(25, 1), 8, .3], [at(26), 4, .4], [at(27), 9, .4], [BUS5, 3, 0], [at(28, 9), 7, .5], [BUS6, 3, 0], [at(29, 8), 8, .4], [end(29) + .1, 13, .2], [at(30), 5, .4], [at(31), 7, .3]]),
    tilt: track(0, [[at(2), 4, .4], [at(2, 6), -3, .4], [at(4), 5, .3], [at(4, 2), 9, .3], [at(6), 3, .3], [at(6, 2), 9, .3], [BUS3, 0, 0], [at(16), 6, .3], [at(16, 4), 10, .4], [at(18), -8, .2], [at(18, 2), 6, .3], [at(18, 5), -6, .2], [at(19, 7), 12, .3], [PLAY2, 6, 0], [at(20, 7), 12, .4], [at(22), -6, .2], [at(22, 3), 9, .4], [carry, 6, .4], [BUS4, 4, 0], [at(24, 4), 10, .3], [at(25), 0, .2], [at(25, 1), 9, .3], [at(27), 12, .4], [BUS5, 3, 0], [at(28, 9), 11, .4], [BUS6, 4, 0], [at(30), 2, .2], [at(30, 3), 9, .3], [at(31), 5, .3], [at(31, 3), 11, .4]]),
    lookX: track(1, [[at(18, 1), -.8, .3], [at(18, 3), 1, .3], [at(19, 1), .5, .2], [at(19, 6), 1, .2]]),
    lookY: track(.1, [[at(2), .5, .3], [at(2, 7), 0, .3], [at(4) - .3, .8, 0], [BUS3, .3, 0], [at(18), 0, 0], [at(19, 1), .8, .2], [at(19, 6), .9, .2], [PLAY2, .5, 0], [at(20, 7), .9, .2], [carry, .7, .3], [BUS4, .5, 0], [BUS5, .2, 0], [at(28, 9), .6, .3], [BUS6, .5, 0]]),
    brow: track(.3, [[at(4), 1.2, .2], [at(5, 3), 1.8, .2], [at(6, 1), 1, .3], [at(16), .7, .2], [at(18), 1.4, .2], [at(18, 4), .2, .2], [at(19, 7), 1.6, .2], [at(20, 7), .8, .3], [at(22), 1.8, .2], [at(23), .5, .3], [at(25), 1.5, .3], [at(27), 1.2, .3], [BUS5, .4, 0], [at(30), 1.4, .2], [at(31), 1.6, .3]]),
    worry: track(0, [[at(16), .6, .3], [HOME2, .7, 0], [at(18, 4), .2, .2], [at(20, 7), 1, .3], [at(22), 0, .2]]),
    smile: track(.5, [[at(2, 5), .1, .4], [at(4), .8, .3], [at(5, 3), 1, .3], [at(16), .2, .3], [HOME2, -.4, 0], [at(19, 7), .3, .3], [at(20, 7), -.3, .3], [at(22), .9, .3], [BUS4, .8, 0], [at(27), 1.2, .3], [BUS5, .9, 0], [at(30), 1.1, .3], [at(31, 3), 1.3, .3]]),
    eyes: track(1, [[at(5, 3), 1.15, .2], [at(6), 1, .3]]),
    near: track([102, -2], [[at(4) - .35, [50, 78], 0], [at(4, 2), [84, 44], .3], [end(4), [50, 78], .4], [at(5, 1), [94, 46], .4], [at(6), [66, 66], .3], [at(6, 1), [92, 30], .3], [end(6), [102, -2], .3], [BUS3, [102, -2], 0], [at(16), [70, 60], .3], [at(16, 4), [94, 24], .3], [HOME2, [18, 96], 0], [at(18), [80, 6], .3], [at(18, 4), [40, 86], .3], [at(19, 1), [72, 44], .3], [PLAY2, [60, 70], 0], [at(20, 7), [88, 52], .4], [at(22), [70, 10], .3], [carry - .2, [84, 56], .3],
      [BUS4, [102, -2], 0], [at(24, 1), [92, 20], .5], [at(24, 6), [60, 70], .5], [at(25, 1), [98, 12], .3], [at(26), [60, 74], .4], [BUS5, [102, -2], 0], [BUS6, [102, -2], 0], [at(29, 8), [100, 10], .4], [at(30), [90, -20], .3], [at(30, 2), [96, 16], .3], [at(31), [60, 70], .4]]),
    far: track([72, 8], [[at(4) - .35, [40, 80], 0], [at(7), [72, 8], 0], [BUS3, [72, 8], 0], [HOME2, [20, 94], 0], [at(18), [84, 0], .3], [at(18, 4), [26, 92], .3], [at(19, 1), [92, 22], .4], [PLAY2, [92, 22], 0], [at(20, 8), [66, 62], .4], [carry - .2, [66, 60], .3], [BUS4, [72, 8], 0], [at(24, 1), [92, -46], .5], [at(24, 6), [40, 80], .5], [at(25, 1), [70, 40], .3], [BUS5, [72, 8], 0]])
  };
  const oskarBack = [[at(4) - .35, at(7) - .35], [BUS3 + .1, HOME2], [carry - .05, BUS4]];

  const bus = track(980, [[HOME1, -60, 0], [HOME1 + .1, 520, 2.6], [PLAY1, 520, 0], [STATION, 420, 0], [at(14) - .45, 980, 0], [POND, 420, 0], [HOME2, 200, 0], [HOME2 + .1, 520, 1.8], [PLAY2, 520, 0], [DRIVE4, 980, 0], [DRIVE6, 980, 0]]);
  const open = track(0, [[at(3, 9), 1, .4], [PLAY1, 0, 0], [PLAY1 + .2, 1, .5], [in1 + 1.35, 0, .3], [STATION, 1, 0], [at(14) - .45, 0, 0], [POND, 1, 0], [HOME2, 0, 0], [at(17, 6), 1, .5], [DRIVE4, 0, 0]]);
  const bark = track(0, [at(8, 8) + .1, end(8) + .1, end(8) + .45].flatMap((b) => [[b, 1, .06], [b + .12, 0, .14]]));
  const flip = track(0, [[at(24, 4), 1, .7]]);
  const card = track(0, [[at(5, 4), 1, .35], [end(5) + .25, 0, .3], [at(13, 8) - .1, 1, .35], [end(13) + .1, 0, .25], [at(29, 8), 1, .35], [end(29) + .65, 0, .25]]);
  const holes = [at(5, 10), at(13, 12), POND, HOME2, end(29) + .25];
  const night = track(0, [[at(11) - .3, 1, .3], [at(11, 6) - .2, 0, .25], [at(14) - .25, 1, .3], [at(14, 6) - .2, 0, .25], [at(17) - .15, 1, .3], [at(17, 6), 0, .3]]);
  const cut = track(0, places.slice(1).flatMap(([c]) => [[c - .22, 1, .2], [c + .02, 0, .34]]));

  const camera = track([700, 420, 1.12], [
    [.1, [640, 380, 1.02], 4], [BUS1, [980, 420, 1.45], 0], [BUS1 + .1, [1010, 430, 1.75], 3], [at(2, 7), [900, 430, 1.55], 1.2], [HOME1, [760, 440, 1.3], 0], [HOME1 + .3, [660, 420, 1.12], 2.4],
    [BUS2, [720, 470, 1.55], 0], [at(6) - .3, [760, 470, 1.6], 0], [at(7) - .35, [330, 420, 1.7], 0], [at(7, 4), [340, 390, 1.95], 2.4],
    [PLAY1, [640, 440, 1.15], 0], [at(8, 6), [900, 500, 1.35], .9], [at(9) - .25, [735, 590, 2.3], 0], [at(10) - .2, [640, 540, 1.5], 0], [in1, [520, 480, 1.35], 1.2],
    [STATION - .75, [640, 380, 1.05], 0], [STATION, [740, 450, 1.25], 0], [at(11, 10), [760, 500, 1.45], 1.4], [at(12) - .25, [745, 590, 2.3], 0], [at(13) - .2, [760, 530, 1.5], 0], [at(14) - .45, [640, 380, 1.05], 0],
    [POND, [740, 470, 1.25], 0], [at(14, 11), [750, 520, 1.45], 1.3], [at(15) - .25, [735, 590, 2.3], 0], [end(15) + .25, [690, 570, 1.8], .5], [BUS3, [590, 430, 1.25], 0], [at(16, 4), [560, 440, 1.35], 1.5],
    [HOME2, [660, 420, 1.1], 0], [at(17, 6), [800, 470, 1.3], 1.6], [walkOut - .1, [640, 470, 1.45], 0], [look, [860, 480, 1.35], 1.4], [at(19, 9), [1010, 560, 1.75], 1], [PLAY2, [760, 440, 1.2], 0], [at(20, 6), [960, 500, 1.5], 1.2], [at(20, 9), [1000, 540, 1.8], 1.6],
    [at(21) - .3, [1040, 610, 2.7], 0], [at(22) - .2, [850, 500, 1.6], 0], [carry - .5, [700, 460, 1.3], 0], [carry, [560, 460, 1.3], 2.2], [DRIVE4, [640, 380, 1.05], 0],
    [BUS4, [1000, 420, 1.55], 0], [at(24, 6), [1060, 410, 1.75], 1], [at(25) - .2, [960, 420, 1.6], 0], [at(26) - .1, [1080, 410, 1.8], 0], [spin + 1.4, [1055, 400, 2.4], .9], [end(27) + .5, [1040, 400, 2.1], 1.6],
    [DRIVE5, [640, 380, 1.05], 0], [BUS5, [960, 420, 1.5], 0], [BUS5 + .1, [990, 420, 1.75], 4], [BUS6, [1030, 410, 1.8], 0], [at(29, 6), [980, 410, 1.6], 1], [at(30) - .2, [950, 410, 1.6], 0], [at(31) - .25, [1050, 395, 2.2], 0], [at(31, 2), [990, 405, 1.7], 1.6],
    [DRIVE6, [700, 400, 1.15], 0], [DRIVE6 + .1, [640, 365, 1.01], 3]
  ]);

  const labels = [
    { at: at(2, 4), text: "die Mütze", x: 1066, y: 356, up: true },
    { at: at(3, 5), text: "der Igel", x: 860, y: 540, up: true },
    { at: at(10, 3) - .1, text: "das Blatt", x: 536, y: 640, up: true, until: 1.1 },
    { at: at(19, 9), text: "die Spuren", x: 1090, y: 664, up: true }
  ];

  const poseOskar = toonPuppet(svg, "Oskar", OSKAR), poseIgel = hedgehogPuppet(svg), alive = place.alive(n, api.calm);
  /* His tracks: past the bus stop, and on to the bench. */
  const trail = (a, b, dx, s) => { let o = ""; for (let x = a, i = 0; x < b; x += dx, i++) o += '<ellipse cx="' + x + '" cy="' + (676 + (i % 2) * 11 + Math.sin(x / 90) * 8) + '" rx="' + 7 * s + '" ry="' + 4 * s + '"/><ellipse cx="' + (x + 9 * s) + '" cy="' + (672 + (i % 2) * 11 + Math.sin(x / 90) * 8) + '" rx="' + 2.5 * s + '" ry="' + 2 * s + '"/>'; return o; };
  const ways = { home: trail(880, 1400, 34, 1.1), play: trail(560, 1000, 32, .9) };
  let printed = "";
  const within = (t, list) => list.some(([a, b]) => between(t, a, b));

  return function render(t) {
    const [since, w, sky] = now(t), inside = w === "bus", snow = sky === "snow" ? 1 : 0, spring = sky === "spring" ? 1 : 0;
    const rolling = w === "drive" || (inside && (t < HOME1 || between(t, at(7) - .35, PLAY1) || between(t, BUS3, HOME2) || between(t, BUS5, BUS6)));
    const outside = between(t, walkOut, DRIVE4);
    alive(t, w, { bus: bus(t), far: rolling ? t * 300 : 700, open: open(t), snow, spring, bark: bark(t), driver: !outside, roll: w === "drive" ? 1 : (w === "home" && t < since + 2.4) ? .7 : .25 });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    const bump = inside && rolling && !api.calm ? Math.sin(t * 13) * .9 + Math.sin(t * 4.1) * 1.1 : 0;

    /* Oskar: his hands stay on the wheel while he drives */
    const o = api.life("Oskar", oskar, t);
    show("oskar", inside || outside);
    o.dir = within(t, oskarBack) ? -1 : 1; o.stride = t * 7.5; o.scarf = outside; o.y += bump;
    const h = poseOskar(o);
    const lampOn = between(t, at(19, 1), carry - .2);
    show("lantern", lampOn); put("lantern", [h.far[0] + 12, h.far[1] + 10]);

    /* the hedgehog */
    const g = api.life("Igel", igel, t), carried = between(t, carry + .15, DRIVE4);
    g.time = t; g.dir = within(t, igelTurned) ? -1 : 1; g.stride = t * 13; g.shadow = inside || t >= BUS4 ? 0 : 1;
    if (between(t, spin, spin + 1.5)) { const c = Math.cos((t - spin) / 1.5 * Math.PI * 6) * -1; g.dir = Math.abs(c) < .3 ? .3 * Math.sign(c || 1) : c; }
    if (t >= spin + 1.5 && t < at(29) + .1) g.dir = -1;
    if (carried) { g.x = (h.near[0] + h.far[0]) / 2 - 8; g.y = (h.near[1] + h.far[1]) / 2 + 26; g.size = .82; g.dir = -1; g.cold = 0; g.worry = 0; g.smile = .7; g.shadow = 0; g.tilt = 4; g.step = 0; }
    if (g.eyes < .3 && !api.calm) g.y += Math.sin(t * 1.7) * 2.2;
    if (inside && !(t >= BUS4)) g.y += bump * 1.3;
    g.ticket = between(t, HOME1, at(5, 10) + .2) || between(t, at(29, 6), end(29) + .7);
    ["red", "yellow", "brown"].forEach((k) => { g[k] = t >= got[k] && t < give[k]; });
    show("igel", !(w === "drive") && !(t < HOME1) && !(w === "home" && snow) && !between(t, PLAY1, out1 - .15) && !between(t, in1 + 1.42, STATION) && !(inside && t < at(4) - .4));
    poseIgel(g);

    /* leaves on their way */
    ["red", "yellow", "brown"].forEach((k, i) => {
      const from = { red: PLAY1, yellow: at(13, 2), brown: POND }[k], fly = between(t, from, got[k]), into = between(t, give[k], give[k] + .5);
      show(k, fly || into);
      if (fly) { const q = flight[k](t), turn = k === "yellow" ? t * 260 : t < got[k] - .5 ? 70 + i * 20 : -60; put(k, q, " rotate(" + f(turn) + ")"); }
      if (into) { const p = (t - give[k]) / .5; put(k, [1160 + (HATX - 1160) * p, 400 - Math.sin(p * Math.PI) * 70 - 0 * p], " rotate(" + f(-60 - p * 200) + ") scale(.85)"); }
    });
    [["bed1", "yellow", -40, -22], ["bed2", "red", 34, 20], ["bed3", "brown", 6, -4]].forEach(([b, k, dx, r]) => { show(b, inside && t >= give[k] + .5); put(b, [HATX + dx, SHELF - 78], " rotate(" + r + ") scale(.8)"); });

    /* the hat, and what becomes of it */
    const q = flip(t), up = q >= .5;
    show("hat", inside && !up); show("nestBack", inside && up); show("nestFront", inside && up);
    const lift = Math.sin(q * Math.PI) * 60, mid = SHELF - 45 - lift;
    put("hat", [HATX - lift * .6, mid], " rotate(" + f(q * 180) + ") translate(0,45)");
    ["nestBack", "nestFront"].forEach((k) => put(k, [HATX - lift * .6, mid], " rotate(" + f((q - 1) * 180) + ") translate(0,-45)"));

    /* breath, prints, sleep */
    const cold = snow && !inside && outside, puff = (t % 2.6) / 1.5;
    show("puff", cold && !api.calm && puff < 1); n.puff.setAttribute("opacity", f(.55 * (1 - puff)));
    put("puff", [o.x + o.dir * (56 + o.lean * 3 + puff * 34), o.y - 236 + o.lean - puff * 16], " scale(" + f(o.dir * (.5 + puff)) + "," + f(.5 + puff) + ")");
    const way = snow && t < DRIVE4 ? (w === "home" ? "home" : w === "play" ? "play" : "") : "";
    if (way !== printed) { printed = way; n.prints.innerHTML = way ? ways[way] : ""; }
    const asleep = between(t, end(27) + .8, BUS6) && inside; show("zzz", asleep && !api.calm);
    if (asleep) [...n.zzz.children].forEach((e, i) => { const p = (t * .35 + i / 3) % 1; e.setAttribute("x", f(HATX + 44 + p * 34 + Math.sin(p * 6) * 6)); e.setAttribute("y", f(350 - p * 70)); e.setAttribute("opacity", f(Math.sin(p * Math.PI))); });

    /* laid over the picture */
    const c = card(t); show("card", c > .01); show("dim", c > .01); n.dim.setAttribute("opacity", f(c * .6)); n.card.setAttribute("opacity", f(c));
    const thump = holes.some((b) => between(t, b, b + .12)) ? 1.03 : 1;
    put("card", [640, 366 + (1 - c) * 60], " scale(" + f(1.3 * thump) + ") rotate(-3)");
    holes.forEach((b, i) => show("hole" + i, t >= b));
    const m = night(t); show("night", m > .01); n.night.setAttribute("opacity", f(m));
    const name = t >= at(17) - 1 ? "Vierte Nacht" : t >= at(14) - 1 ? "Dritte Nacht" : "Zweite Nacht";
    if (n.nightname.textContent !== name) n.nightname.textContent = name;
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));

    const label = labels.find((l) => between(t, l.at, l.at + (l.until || 1.8)));
    n.label.innerHTML = label ? api.label(label, t - label.at, z, label.until || 1.8) : "";
  };
}
