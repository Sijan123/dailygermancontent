/*
 * Die Kuh mit der Krone.
 *
 * Every night one more climbs out of its picture, every morning something small is wrong. Then the light goes on,
 * and three of them jump back into the first picture they can find. The fourth picture, the empty ballroom that
 * has hung there since line two, is where they all end up.
 */

import { toon, toonPuppet, cow, cowPuppet, CROWN } from "../../engine/toons.js";
import { track, lerp } from "../../engine/timeline.js";
import * as place from "../../engine/places/museum.js";

export const gaps = { 1: 3.1, 2: .9, 3: 1, 4: .9, 5: 1.7, 6: .9, 7: 1.7, 8: 5.2, 9: .9, 10: 1.3, 11: .8, 12: 1.4, 13: 2.2, 14: 1.2, 15: 3.2, 16: .9, 17: 1.1, 18: .9, 19: .7, 20: .5, 21: 1.5, 22: 1.4, 23: 3.5, 24: .9, 25: .7, 26: 1.7, 27: 1.3, 28: .6, 29: 1.3, 30: 1.2, 31: 1.2, 32: 2.8 };
export const tail = 8;
export const extras = [];
export const words = [
  ["das Bild, die Bilder", "picture, pictures"], ["der König, die Krone, der Thron", "king, crown, throne"], ["die Nachtwächterin", "night guard (a woman)"], ["nass", "wet"], ["die Säule", "column"], ["einer nach dem anderen", "one after another"], ["seitdem", "since then"],
  ["Hier stimmt etwas nicht!", "Something isn't right here!"], ["Was ist denn hier los?", "What's going on here?"], ["Jetzt reicht es!", "That's enough!"]
];

/* ---- who is in it ---- */

const base = { hip: -76, blush: "#dd7f63" };
const LOOKS = {
  Wanda: { ...base, size: .86, skin: "#f0c09a", hair: "#c9622f", style: "long", fringe: false, coat: "#3a4f8f", dark: "#22305f", lit: "#7f96d6", trim: "#e8c35c", trousers: "#2c3558", boots: "#2a2430", hand: "#f0c09a", scarf: "#e8c35c", hat: "#3a4f8f", hatDark: "#22305f", cap: "#3a4f8f" },
  Koenig: { ...base, size: .86, skin: "#eab68e", hair: "#55505c", style: "short", moustache: "#55505c", coat: "#6a48b0", dark: "#3a2470", lit: "#b49cf0", trim: "#f0c450", trousers: "#3a2470", boots: "#6b3a1c", hand: "#eab68e", scarf: "#f0c450", hat: "#6a48b0", hatDark: "#3a2470" },
  Fischer: { ...base, size: .86, skin: "#c98a5e", hair: "#8a4a24", style: "short", moustache: "#8a4a24", coat: "#f2c02e", dark: "#a87410", lit: "#fff0a8", trim: "#a87410", trousers: "#a87410", boots: "#2f6f8f", hand: "#c98a5e", scarf: "#d9503f", hat: "#f2c02e", hatDark: "#a87410" },
  Direktorin: { ...base, size: .92, skin: "#8f5f42", blush: "#b5573a", hair: "#2a1a1c", style: "bun", glasses: true, fringe: false, coat: "#b53a5a", dark: "#6b1a34", lit: "#f08aa4", trim: "#ffd9c0", trousers: "#3a2430", boots: "#2c2438", hand: "#8f5f42", scarf: "#ffe3a0", hat: "#b53a5a", hatDark: "#6b1a34" },
  Kind: { ...base, size: .56, skin: "#a86c48", blush: "#b5573a", hair: "#2a1a1c", style: "tails", fringe: false, coat: "#4fae8f", dark: "#226b55", lit: "#a8e8d0", trim: "#ffd24d", trousers: "#d9607a", boots: "#ffb03a", hand: "#a86c48", scarf: "#ff7a6a", hat: "#4fae8f", hatDark: "#226b55" },
  Mutter: { ...base, size: .84, skin: "#a86c48", blush: "#b5573a", hair: "#2a1a1c", style: "long", fringe: false, coat: "#e07a4f", dark: "#8f3f22", lit: "#ffc09a", trim: "#8f3f22", trousers: "#3a4a6a", boots: "#3a2622", hand: "#a86c48", scarf: "#fff0c4", hat: "#444", hatDark: "#222" },
  Gast1: { ...base, size: .84, skin: "#f0c3a0", hair: "#d9b25a", style: "short", coat: "#4f7fc0", dark: "#28497d", lit: "#9cc2ee", trim: "#28497d", trousers: "#5a4a3a", boots: "#3a2622", hand: "#f0c3a0", scarf: "#fff0c4", hat: "#444", hatDark: "#222" },
  Gast2: { ...base, size: .8, skin: "#e2ad84", hair: "#c9c2c8", style: "bun", glasses: true, fringe: false, coat: "#6fa05a", dark: "#35602c", lit: "#b8dca0", trim: "#35602c", trousers: "#4a3a5c", boots: "#3a2622", hand: "#e2ad84", scarf: "#ffd24d", hat: "#444", hatDark: "#222" },
  Gast3: { ...base, size: .9, skin: "#7a4c34", hair: "#1f1a22", style: "short", moustache: "#1f1a22", coat: "#c9503f", dark: "#7a2418", lit: "#f09a8a", trim: "#7a2418", trousers: "#3a3f5a", boots: "#3a2622", hand: "#7a4c34", scarf: "#ffe08a", hat: "#444", hatDark: "#222" },
  Gast4: { ...base, size: .82, skin: "#f0c3a0", hair: "#6b3f22", style: "long", fringe: false, coat: "#d98ab0", dark: "#8a3f66", lit: "#ffd0e4", trim: "#8a3f66", trousers: "#3a4a6a", boots: "#7a3a22", hand: "#f0c3a0", scarf: "#fff", hat: "#444", hatDark: "#222" }
};
const crown = (key) => '<g data-s="' + key + '" transform="translate(2,-62)">' + CROWN + '</g>';
const beard = (c, line, extra = "") => '<path d="M-22,14C-26,52 -4,88 24,92C48,88 60,52 52,12C50,26 44,22 40,24Q24,16 6,24C-2,24 -14,26 -22,14Z" fill="' + c + '" stroke="#0002" stroke-width="2"/><path d="M0,44Q4,64 14,76M24,50V80M44,42Q44,62 36,74" fill="none" stroke="' + line + '" stroke-width="3" stroke-linecap="round" opacity=".6"/>' + extra;
const GRASS = '<g data-s="grass"><g fill="none" stroke="#4f9a3c" stroke-width="5" stroke-linecap="round"><path d="M4,46Q-16,46 -26,34M8,56Q-10,66 -24,62M30,62Q34,84 50,92M40,48Q60,52 70,42M16,66Q10,86 -2,96M44,58Q62,66 72,64"/></g><g transform="translate(50,70)"><circle cx="0" cy="-8" r="6.500" fill="#fff"/><circle cx="8" cy="-1" r="6.500" fill="#fff"/><circle cx="5" cy="8" r="6.500" fill="#fff"/><circle cx="-5" cy="8" r="6.500" fill="#fff"/><circle cx="-8" cy="-1" r="6.500" fill="#fff"/><circle r="5.500" fill="#ffc93a"/></g></g>';
const RAINHAT = '<path d="M-74,-14C-64,-26 -54,-30 -50,-40C-46,-84 50,-86 56,-42C60,-32 76,-28 86,-20C60,-30 -30,-34 -74,-14Z" fill="#f2c02e" stroke="#a87410" stroke-width="3" stroke-linejoin="round"/><path d="M-50,-42Q0,-56 56,-44" fill="none" stroke="#a87410" stroke-width="4"/><path d="M-30,-54Q-24,-70 -6,-74" fill="none" stroke="#fff6c4" stroke-width="5" stroke-linecap="round"/>';
const EXTRA = {
  Koenig: (s) => s.replace('<path data-t="mouth"', beard("#55505c", "#2f2b36", GRASS) + '<path data-t="mouth"').replace('<g data-t="hat">', crown("crownK") + '<g data-t="hat">'),
  Fischer: (s) => s.replace('<path data-t="mouth"', beard("#8a4a24", "#5a2c12") + '<path data-t="mouth"').replace('<g data-t="hat">', RAINHAT + '<g data-t="hat">'),
  Direktorin: (s) => s.replace('<g data-t="hat">', crown("crownD") + '<g data-t="hat">')
};
const PEOPLE = Object.keys(LOOKS), QUEUE = ["Gast1", "Gast2", "Gast3", "Gast4"], ALL = [...PEOPLE, "Kuh"];

/* ---- things ---- */

const PUDDLES = '<g data-s="puddles"><g fill="#8fd0e8" stroke="#e4f7fc" stroke-width="3" opacity=".9"><path d="M330,600Q390,580 450,598T520,618Q440,640 372,628T330,600Z"/><path d="M170,664Q220,646 270,660T300,684Q230,700 190,690T170,664Z"/><path d="M590,676Q650,654 716,672T740,696Q660,712 620,702T590,676Z"/><path d="M640,574Q680,564 716,574T700,588Q660,594 640,574Z"/></g><path d="M352,604q20,-9 44,-9M196,668q16,-7 34,-6M622,682q20,-9 40,-9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#5fa8c4" opacity=".65">' + [[300, 634, -20], [326, 648, 4], [545, 640, 12], [572, 656, 0], [474, 648, -8], [500, 664, 8]].map(([x, y, r]) => '<path transform="translate(' + x + "," + y + ") rotate(" + r + ')" d="M-15,0Q-15,-7 -4,-7H8Q17,-6 17,0T8,7H-4Q-15,7 -15,0Z"/>').join("") + '</g></g>';
const DRIPS = '<g data-s="drips" fill="#8fd0e8" stroke="#fff" stroke-width="1.500">' + '<path d="M0,-10C7,2 7,8 0,10C-7,8 -7,2 0,-10Z"/>'.repeat(5) + '</g>';
const TORCH = '<linearGradient id="kkTorch" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff3b8" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient>';
const TORCHLIGHT = '<g data-s="torch"><path d="M-14,-9L-470,-120V120L-14,9Z" fill="url(#kkTorch)"/><path d="M-16,-11H2V11H-16ZM2,-7H30V7H2Z" fill="#3a3f4a" stroke="#1c2028" stroke-width="2.500"/></g>';
const LEAF = '<g data-s="leaf"><path d="M-14,0Q0,-16 16,0Q0,14 -14,0Z" fill="#d98a3a" stroke="#8f4f18" stroke-width="2"/><path d="M-20,2L12,0" stroke="#8f4f18" stroke-width="2"/></g>';
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
/* The poster at the door, with a cow that is not a puppet. */
const COWHEAD = '<path d="M-34,-44C-52,-54 -56,-78 -42,-88C-44,-70 -34,-62 -18,-58ZM34,-44C52,-54 56,-78 42,-88C44,-70 34,-62 18,-58Z" fill="#f4e2b8" stroke="#4a3226" stroke-width="3"/><path d="M-34,-32C-62,-50 -78,-38 -76,-26C-66,-14 -46,-14 -32,-20ZM44,-34C66,-48 80,-38 78,-26C70,-16 54,-16 42,-22Z" fill="#8a5a3c" stroke="#4a3226" stroke-width="3"/><path d="M-38,-34C-34,-62 38,-62 44,-34C50,-4 48,20 40,34H-26C-38,18 -42,-8 -38,-34Z" fill="#fffaf0" stroke="#4a3226" stroke-width="4"/><path d="M-37,-36C-32,-60 -6,-60 2,-54C10,-30 -2,2 -18,4C-36,0 -42,-20 -37,-36Z" fill="#8a5a3c"/><path d="M-32,22C-34,4 -8,0 10,0S54,4 52,22C50,42 30,44 10,44S-30,42 -32,22Z" fill="#f2b0a4" stroke="#4a3226" stroke-width="4"/><g fill="#2c1b14"><circle cx="-10" cy="-14" r="9"/><circle cx="24" cy="-14" r="9"/></g><g fill="#fff"><circle cx="-7" cy="-17" r="3"/><circle cx="27" cy="-17" r="3"/></g><path d="M-10,30Q10,40 32,30" fill="none" stroke="#4a3226" stroke-width="4" stroke-linecap="round"/><g transform="translate(4,-58) rotate(6) scale(.9)">' + CROWN + '</g>';
const POSTER = '<g transform="translate(196,472)"><rect x="-82" y="-138" width="164" height="236" rx="6" fill="#4a2c1c"/><rect x="-74" y="-130" width="148" height="220" fill="#ffe9a8"/><circle cy="-34" r="66" fill="#f7a84f"/><g transform="translate(-3,-10) scale(.82)">' + COWHEAD + '</g><text y="58" font-size="24" text-anchor="middle" fill="#8f1f35" ' + FONT + '>Die Kuh mit</text><text y="82" font-size="24" text-anchor="middle" fill="#8f1f35" ' + FONT + '>der Krone</text><path d="M-50,98V128M50,98V128" stroke="#4a2c1c" stroke-width="10"/></g>';

const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
export function draw() {
  const who = (w) => g("is" + w, w === "Kuh" ? cow() : (EXTRA[w] || ((s) => s))(toon(w, LOOKS[w])));
  return '<defs>' + place.PAINT + TORCH + '</defs><g data-s="world">' + place.HALL + PUDDLES + place.BEHIND + place.COLUMN + place.RADIO + g("floor", ALL.map(who).join("")) + DRIPS + TORCHLIGHT + g("loose", CROWN) + place.NOTES + place.STREET + LEAF + g("label", "") + '</g><rect data-s="cut" width="1280" height="720" fill="#fff6e2"/><rect data-s="black" width="1280" height="720" fill="#0c1230"/>';
}

/* ---- the moments both the picture and the sound need ---- */

function marks(T) {
  const at = T.at, end = T.end;
  const m = { in1: at(1, 7) - .35, day0: at(3) - .35, talk: at(3, 5) - .2, on1: at(4, 8) + .1, glide: at(4, 11) - .1, ask: at(5) - .25, stand: at(6, 1), out1: at(6, 6), m1: at(8) - 2.55, n2: at(10) - .75, out2: at(10, 4), m2: at(10, 9) - .2, n3: at(12) - .8, out3: at(12, 4) - .1, m3: at(13) - .5,
    n4: at(15) - 2.55, on4: at(16, 6), k4: at(16, 8), f4: at(16, 10), c4: at(16, 12), light: at(17, 12) + .05, go: at(20) + .05, m4: at(23) - 2.6, street: at(26) - .7, after: at(27) - .55, a29: at(29) - .35, b29: at(29, 4) - .15, c29: at(29, 7) - .15, day30: at(30) - .4, last: at(31) - .55 };
  m.land = m.go + 1.95; m.zoom = at(31, 6); m.backOut = end(32) + 3.1;
  m.nights = [[0, m.day0], [m.talk, m.m1], [m.n2, m.m2], [m.n3, m.m3], [m.n4, m.light], [m.last, T.duration + 1]];
  m.music = [[m.on1, m.m1], [m.n2, m.m2], [m.n3, m.m3], [m.on4, m.light], [m.last, T.duration + 1]];
  return m;
}
const BEAT = .84;      // two beats of the waltz: one sway

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T), D = T.duration, beds = [["night", 0, m.day0, .1], ["birds", m.day0, m.talk, .2], ["clock", m.talk, m.on1, .1], ["clock", m.n4, m.on4, .12], ["foyer", at(23, 6), m.street, .07], ["birds", m.street, m.after, .12], ["foyer", m.street, m.day30, .16]];
  [.15, .11, .11, .15, .17].forEach((v, i) => beds.push(["waltz", m.music[i][0], Math.min(D, m.music[i][1]), v]));
  const stomp = []; for (let t = m.out3 + 1.3; t < m.m3 - .2; t += BEAT) stomp.push(["thump", t, .42]); for (let t = m.c4 + 1.3; t < m.light - .1; t += BEAT * .8) stomp.push(["thump", t, .3]);
  return { beds, cues: [["click", m.on1 - .1, .4], ["fluff", m.out1 + .85, .3], ["trumpet", at(6) - .1, .05], ["dot", at(8, 11), .25], ["splash", m.out2 + .9, .3], ["drip", at(10, 11), .35], ["drip", at(10, 14), .35], ["drip", at(11) + .1, .3], ["drip", at(11, 2), .3], ["drip", at(11, 6), .25], ["moo", at(12, 7) + .55, .4], ...stomp, ["grass", at(13, 6), .2], ["thump", at(14, 2), .2],
    ["click", m.on4 - .1, .4], ["fluff", m.k4 + .85, .22], ["splash", m.f4 + .85, .2], ["thump", m.c4 + .9, .35], ["lever", m.light - .05, .5], ["paws", m.go, .35], ["paws", m.go + .35, .35], ["paws", m.go + .7, .3], ["splash", m.go + 1.75, .35], ["grass", m.go + 1.85, .3], ["thump", m.land, .35], ["ding", m.land + .35, .22], ["moo", end(22) + .15, .2],
    ["door", at(23, 6) - .6, .25], ["giggle", at(25, 2) + .1, .35], ["giggle", at(25, 2) + 1.1, .2], ["laugh", at(25, 5) + .2, .25], ["laugh", at(25, 12) + .2, .4], ["bell", at(26) - .2, .12], ["moo", at(26, 12), .25], ["page", m.a29 + .1, .25], ["page", m.b29 + .1, .25], ["page", m.c29 + .1, .25], ["dot", at(30, 9), .2], ["click", m.last + .2, .3], ["moo", end(32) + .9, .28], ["ding", end(32) + .2, .12]].filter((c) => c[1] >= 0 && c[1] < D) };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; }); n.muPoster.innerHTML = POSTER;
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x)), ease = (p) => p * p * (3 - 2 * p), P = place.PICS;
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const inside = (list, t) => list.find(([a, b]) => t >= a && t < b), isNight = (t) => !!inside(m.nights, t), music = (t) => (inside(m.music, t) ? 1 : 0);

  /* ---- faces: these run through the whole story ---- */
  const face = { lean: 0, tilt: 0, lookX: .9, lookY: 0, brow: .4, worry: 0, smile: .5, eyes: 1, y: 0 };
  const act = (keys) => Object.fromEntries(Object.entries(face).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const faces = {
    Wanda: act({
      tilt: [0, [[m.in1, 4, 0], [m.talk, -6, 0], [at(3, 13), 6, .4], [at(3, 16), -5, .3], [at(4), 5, 0], [at(4, 8), 8, .3], [m.ask, -6, .3], [at(5, 2), 6, .3], [at(5, 4), -4, .3], [m.stand, 3, .4], [at(7), -6, .3], [m.n4, 0, 0], [at(18), -7, .2], [at(21, 4), 8, .4], [at(22), -7, .2], [at(22, 3), 7, .4], [m.m4, 5, 0], [at(27, 1), 5, .3], [at(27, 8), -5, .3], [at(28), 4, .3], [at(28, 4), -7, .4], [m.b29, 16, 0], [m.last, 0, 0]]],
      lookY: [0, [[m.talk, -.4, 0], [at(4), .5, 0], [m.glide, 0, .3], [m.ask, -.5, .3], [m.out1 + .6, 0, .3], [m.n4, .2, 0], [at(17), 0, .3], [at(21), -.5, .3], [at(23, 6), 0, .3], [at(28), 0, .3]]],
      brow: [.5, [[at(5), 1.3, .3], [m.stand, 2, .2], [at(7, 4), 1.2, .4], [m.n2, .7, 0], [m.n4, .6, 0], [m.light + .05, 2.1, .1], [at(22), 1.8, .2], [at(27, 8), 1.3, .3], [at(28, 4), 1.6, .3], [m.last, .8, 0]]], worry: [0, [[m.light + .05, 1, .1], [m.street, 0, 0], [at(28), .4, .3], [at(28, 4), 0, .3]]],
      smile: [.5, [[m.glide, 1.1, .3], [m.stand, .1, .2], [at(7), .5, .3], [end(7), 1.2, .3], [m.n4, 1, 0], [m.light + .05, -.7, .1], [at(22), -.6, .2], [m.street, .6, 0], [at(28, 4), 1.1, .3], [m.b29, .6, 0], [m.last, 1.2, 0]]], eyes: [1, [[m.glide, .1, .4], [m.ask, 1, .3], [m.stand, 1.2, .2], [at(7, 4), 1, .3], [m.light + .05, 1.3, .1], [m.m4, 1.1, 0], [m.street, 1, 0], [m.b29, 0, 0], [m.c29, 1, 0]]]
    }),
    Koenig: act({
      tilt: [0, [[m.stand, -5, .4], [at(7), -7, .2], [at(7, 3), 5, .3], [at(7, 5), -5, .3], [at(7, 8), 7, .4], [m.m1, 0, 0], [m.n2, 0, 0], [at(18), -5, .2], [at(19), 8, .2], [at(19, 1), -6, .2], [m.m4, 0, 0], [m.a29, 0, 0]]],
      lookX: [1, [[at(3, 14), 1, .3], [m.m1, .2, 0], [at(9), 1, .4], [m.m2, -.3, 0], [m.m3, -.4, 0], [at(13, 6), .8, .3], [m.n4, .4, 0], [at(18), 1, .1], [m.m4, .6, 0], [m.a29, -.4, 0]]], lookY: [0, [[m.ask, .6, .5], [m.out1, 0, .4], [m.m1, -.4, 0], [at(9), .6, .4], [m.m3, -.7, 0], [at(13, 6), .9, .3], [m.n4, 0, 0]]],
      brow: [.1, [[m.ask + .3, 1.6, .4], [at(7), 1.8, .2], [at(7, 4), .6, .3], [m.m1, 1.4, 0], [m.m3, 1.6, 0], [m.n4, 1, 0], [m.light + .05, 2.1, .1], [m.last, .9, 0]]], worry: [0, [[at(7, 4), .7, .3], [end(7), 0, .3], [m.light + .05, 1, .1], [m.last, 0, 0]]],
      smile: [-.3, [[m.stand, .4, .4], [at(7), 1, .2], [at(7, 4), -.2, .3], [end(7), 1.1, .3], [m.m1, .2, 0], [m.n2, 1.1, 0], [m.m2, .1, 0], [m.n3, 1.1, 0], [m.m3, .1, 0], [m.n4, 1, 0], [m.light + .05, -.6, .1], [m.m4, -.1, 0], [m.last, 1.2, 0]]], eyes: [1, [[m.ask + .3, 1.2, .3], [at(7, 4), 1, .3], [m.light + .05, 1.3, .1], [m.m4, 1.1, 0], [m.last, 1, 0]]]
    }),
    Fischer: act({
      lookX: [1, [[m.m2, -.4, 0], [at(11), .9, .4], [m.m3, -.8, 0], [m.n4, 1, 0], [m.m4, .2, 0], [at(24), -1, .3], [m.a29, .2, 0]]], lookY: [0, [[m.m2, -.6, 0], [at(11), .5, .4], [m.m3, -.6, 0], [m.n4, 0, 0]]], brow: [.3, [[m.out2, 1.6, .2], [m.m2, 1.5, 0], [m.n4, .8, 0], [m.light + .05, 2.1, .1], [m.m4, 1.5, 0], [m.last, .8, 0]]], worry: [0, [[m.light + .05, 1, .1], [m.last, 0, 0]]],
      smile: [.2, [[m.out2, 1.1, .2], [m.m2, .3, 0], [m.n3, 1.1, 0], [m.m3, .2, 0], [m.n4, 1, 0], [m.light + .05, -.6, .1], [m.m4, -.3, 0], [m.a29, .9, 0], [m.last, 1.1, 0]]], eyes: [1, [[m.light + .05, 1.3, .1], [m.m4, 1.1, 0], [m.last, 1, 0]]]
    }),
    Direktorin: act({
      tilt: [0, [[m.day0, 0, 0], [at(3, 2), 6, .5], [m.m1, 0, 0], [at(8, 9), 8, .4], [at(9), -6, .3], [at(9, 2), 8, .4], [at(9, 5), -5, .3], [m.m2, 8, 0], [at(11), -7, .3], [at(11, 3), 8, .4], [at(11, 6), -6, .3], [m.m3, 5, 0], [at(14), -8, .2], [at(14, 2), 5, .2], [at(14, 3), -5, .3], [at(14, 7), 7, .2], [m.n4, 0, 0], [at(18), -8, .15], [at(18, 3), 7, .3], [at(20), 0, .3], [at(23, 2), -5, .4], [at(25, 8), 10, .3], [at(25, 12), -12, .3], [m.after, 0, 0], [at(27), -6, .3], [at(27, 3), 6, .3], [at(27, 7), -7, .2], [at(27, 9), 6, .3], [at(28), 4, .3], [m.c29, 0, 0], [at(32), -5, .3], [at(32, 2), 6, .4], [at(32, 5), -6, .3]]],
      lookY: [0, [[m.m1, -.2, 0], [at(9), -.5, .3], [m.m2, .9, 0], [at(11), -.3, .4], [at(13), -.3, 0], [m.m4, -.3, 0], [at(25, 8), -.3, .3], [m.after, 0, 0]]], lookX: [.9, [[m.day0, -1, 0], [at(3, 2), 1, .6], [m.m1, .9, 0], [m.c29, 0, 0], [m.last, .9, 0]]],
      brow: [.2, [[at(8, 9), 1.4, .3], [at(9, 2), -.3, .3], [m.m2, 1.4, 0], [at(11, 2), -.4, .3], [m.m3, -.5, 0], [m.n4, -.3, 0], [m.k4, 1.8, .3], [m.light, -.5, .1], [at(20), 1.8, .2], [m.m4, 2, 0], [m.after, 1.4, 0], [at(27, 8), 1.9, .3], [m.c29, .3, 0], [m.last, .9, 0], [at(32, 1), 1.7, .4]]], worry: [-.3, [[m.m1, -.5, 0], [m.m3, -1.1, 0], [m.k4, .3, .3], [m.light, -1, .1], [at(20), .2, .2], [m.m4, 1, 0], [at(25, 8), 0, .3], [m.after, 0, 0]]],
      smile: [-.1, [[m.day0, -.4, 0], [m.m1, 0, 0], [at(9, 2), -.5, .3], [m.m3, -.8, 0], [m.light, -.5, .1], [m.m4, -.6, 0], [at(25, 7), -.2, .3], [at(25, 9), 1.3, .3], [m.after, 1.1, 0], [m.c29, .8, 0], [m.last, 1, 0], [at(32, 3), 1.3, .4]]], eyes: [1, [[at(9, 2), .6, .3], [m.m2, 1.1, 0], [at(11, 2), .55, .3], [m.m3, .7, 0], [m.k4, 1.25, .2], [m.light, 1.1, .1], [m.m4, 1.3, 0], [at(25, 12), .1, .3], [m.street, 1, 0], [m.last, 1, 0]]]
    }),
    Kind: act({ tilt: [0, [[at(24), -8, .2], [at(24, 2), 7, .3], [at(24, 7), -8, .3], [at(25, 2), 10, .2], [at(25, 5), -8, .4]]], lookY: [0, [[at(23, 12), -.5, .4]]], brow: [.6, [[at(23, 12), 1.9, .3]]], smile: [.6, [[at(24), 1.1, .3], [at(25, 1), 1.5, .3]]], eyes: [1, [[at(23, 12), 1.25, .3], [at(25, 2), .1, .2], [at(25, 7), 1, .4], [at(25, 12), .1, .3], [m.street, 1, 0]]] }),
    Mutter: act({ tilt: [0, [[at(24, 1), 7, .4], [at(25, 4), -11, .3], [at(25, 7), 6, .4]]], lookY: [0, [[at(24, 2), -.4, .4]]], brow: [.4, [[at(24, 3), 1.8, .3]]], smile: [.5, [[at(24, 3), .2, .3], [at(25, 3), 1.4, .3]]], eyes: [1, [[at(25, 5), .1, .3], [at(25, 9), 1, .3], [m.street, 1, 0]]] }),
    Kuh: act({
      tilt: [0, [[m.out3, -6, .3], [m.m3, 0, 0], [m.land, 0, 0], [at(21), 0, 0], [at(22, 3), -5, .5], [end(22), 5, .4], [at(24, 4), -6, .5], [at(25), 5, .6], [m.a29, 0, 0]]], lookX: [.4, [[m.m2, .4, 0], [m.m3, -.6, 0], [m.n4, .5, 0], [m.light + .05, 1, .1], [m.land, .2, .3], [at(22, 3), .8, .5], [at(24), .9, .4], [m.a29, .2, 0]]], lookY: [0, [[m.m3, -.6, 0], [m.n4, 0, 0], [m.land, 0, 0], [at(24), .5, .4], [m.a29, 0, 0]]],
      brow: [.3, [[m.out3, 1.6, .2], [m.m3, 1.4, 0], [m.n4, .6, 0], [m.light + .05, 2, .1], [m.land + .3, .2, .4], [at(24), .9, .4], [m.last, .8, 0]]], smile: [.4, [[m.out3, 1.1, .3], [m.m3, .3, 0], [m.n4, .9, 0], [m.light + .05, 0, .1], [m.land + .4, .9, .4], [m.last, 1.1, 0]]], eyes: [1, [[m.light + .05, 1.3, .1], [m.land + .3, .9, .3], [at(22, 3), .7, .5], [at(24), 1, .3], [m.last, 1, 0]]]
    }),
    Gast1: act({ smile: [1, []] }), Gast2: act({ smile: [1, []] }), Gast3: act({ smile: [1, []] }), Gast4: act({ smile: [1, []] })
  };
  const VOICE = { Koenig: "König" };

  /* ---- where somebody is: { l: layer, x, y, s: size, … } ---- */
  const N0 = [12, 96], F0 = [20, 94], ARMN = [-26, 84], ARMF = [34, 80];
  const SPOT = {
    king: { Koenig: [150, 446, .7], Fischer: [150, 446, .7], Wanda: [150, 446, .68], Direktorin: [150, 446, .7], Kuh: [148, 400, .72] },
    sea: { Fischer: [388, 414, .66], Koenig: [386, 420, .66], Kuh: [388, 380, .68] }, meadow: { Kuh: [636, 378, .66], Fischer: [630, 392, .64], Koenig: [630, 392, .64] }
  };
  const hang = (w, pic, more) => () => { const [x, y, s] = SPOT[pic][w]; return { l: "in_" + pic, x, y, s, dir: 1, still: 1, sit: w === "Kuh" && pic !== "meadow" ? 1 : 0, near: pic === "king" ? ARMN : N0, far: pic === "king" ? ARMF : F0, ...more }; };
  const SIZE = (w) => (w === "Kuh" ? .82 : LOOKS[w].size);
  /** Out of a picture and onto the floor, .95 seconds; it starts behind the frame and lands in front of it. */
  const climb = (w, from, pic, x1, y1, dir) => (t) => { const q = clamp((t - from) / .95), [x, y, s] = SPOT[pic][w], e = ease(q); return { l: q < .3 ? "in_" + pic : "floor", x: lerp(x, x1, e), y: lerp(y, y1, e) - Math.sin(q * Math.PI) * 54, s: lerp(s, SIZE(w), e), dir, near: [-54, -34], far: [70, -40], hop: 0, air: 1, sit: 0 }; };
  const leap = (w, from, x0, y0, pic, dir) => (t) => { const q = clamp((t - from) / .75), [x, y, s] = SPOT[pic][w], e = ease(q); return { l: q > .72 ? "in_" + pic : "floor", x: lerp(x0, x, e), y: lerp(y0, y, e) - Math.sin(q * Math.PI) * 90, s: lerp(SIZE(w), s, e), dir, near: [-60, -50], far: [70, -56], air: 1, sit: w === "Kuh" && q > .72 && pic === "king" ? 1 : 0, lean: Math.sin(q * Math.PI) * 14 }; };
  const walk = (x0, x1, y, from, len, more) => (t) => { const q = clamp((t - from) / len), e = ease(q), v = Math.abs(x1 - x0) * 6 * q * (1 - q) / len; return { l: "floor", x: lerp(x0, x1, e), y, dir: x1 < x0 ? -1 : 1, step: Math.min(1, v / 150), stride: lerp(x0, x1, e) * .055, ...(typeof more === "function" ? more(t) : more) }; };
  /* The dance goes faster in line 17 and stops dead when the light comes on. */
  const run = (t) => { const u = Math.min(t, m.light + .02), k = Math.max(0, u - at(17)); return u >= m.n4 && u <= m.light + .02 ? u + k * k * .16 : t; };
  const sway = (t) => Math.sin(run(t) * Math.PI / BEAT), bounce = (t) => Math.abs(Math.cos(run(t) * Math.PI / BEAT));
  const turning = (c) => { const q = Math.max(-1, Math.min(1, c * 2.4)); return Math.abs(q) < .24 ? (q < 0 ? -.24 : .24) : q; };
  /** Two people round one middle, looking at each other; `side` is 0 or 1. */
  const pair = (side, cx, cy, R, l = "floor", s = null, w = 1.25) => (t) => { const a = run(t) * w + side * Math.PI, c = Math.cos(a), b = bounce(t) * 11, k = s ? s / .86 : 1; return { l, s, x: cx + c * R, y: cy + Math.sin(a) * 15 * k, dir: turning(-c), hop: b, lean: sway(t) * 4, tiltAdd: sway(t) * 6, step: .45, stride: run(t) * 7.5, near: [60, 44 + sway(t) * 8], far: [84, -18 - sway(t) * 12] }; };
  const solo = (cx, cy, R, ph, l = "floor", s = null) => (t) => { const a = run(t) * 1.5 + ph, sw = Math.sin(run(t) * Math.PI / BEAT + ph); return { l, s, x: cx + Math.sin(a) * R, y: cy + Math.cos(a) * 10, dir: turning(Math.cos(a)), hop: bounce(t) * 13, lean: sw * 7, tiltAdd: sw * 8, step: .6, stride: run(t) * 7.5, near: [-58, -46 - sw * 26], far: [72, -46 + sw * 26] }; };
  const jig = (cx, cy, R, l = "floor", s = null) => (t) => { const a = run(t) * 1.2, b = Math.pow(bounce(t), .7); return { l, s, x: cx + Math.sin(a) * R, y: cy, dir: turning(Math.cos(a) + .25), up: 1, swing: sway(t), hop: b * 24, lean: sway(t) * 6, step: .7, stride: run(t) * 7.5, wag: Math.sin(run(t) * 6), open: between(t, at(12, 7) + .5, at(12, 7) + 1.9) || between(t, end(32) + .9, end(32) + 2.3) ? .8 : 0 }; };
  const stand = (x, y, dir, more) => (t) => ({ l: "floor", x, y, dir, near: N0, far: F0, ...(typeof more === "function" ? more(t) : more) });
  const hands = (near, far) => { const a = track(...near), b = track(...far); return (t) => ({ near: a(t), far: b(t) }); };
  const away = () => null, jolt = (t) => ({ hop: Math.sin(clamp((t - m.light) / .3) * Math.PI) * 22 });

  /* At the moment the light comes on everybody is where the dance had got to. */
  const d4 = { Wanda: pair(0, 236, 650, 74), Koenig: pair(1, 236, 650, 74), Fischer: solo(446, 656, 26, .4), Kuh: jig(616, 650, 26) };
  const stuck = (w) => (t) => { const s = d4[w](m.light), j = jolt(t); return { ...s, dir: w === "Wanda" || w === "Koenig" || w === "Fischer" ? 1 : 1, hop: j.hop, step: 0, lean: 0, tiltAdd: 0, up: w === "Kuh" ? 1 : 0, swing: 0, near: [-44, -36], far: [64, -52] }; };
  const from4 = (w) => d4[w](m.light);
  const dash = (w, x1, y1, dir) => (t) => { const s = from4(w), q = clamp((t - m.go) / 1); return { l: "floor", x: lerp(s.x, x1, q), y: lerp(s.y, y1, q), dir, step: 1, stride: t * 16, lean: 9, near: [-60, -20], far: [74, -30], up: 0, hop: 6 }; };
  const laughing = (from, until) => (t) => ({ hop: between(t, from, until) ? Math.abs(Math.sin((t - from) * 13)) * 9 : 0, lean: between(t, from, until) ? Math.sin((t - from) * 6.5) * 5 : 0 });
  const B = "in_ball";

  const plan = {
    Wanda: [[0, away], [m.in1, walk(1180, 700, 648, m.in1, 4.6, { near: N0, far: [84, 26] })], [at(2, 6) - .15, away], [m.talk, stand(500, 652, 1, hands([N0, [[at(3, 12), [46, 40], .4]]], [[20, 94], [[at(3, 9), [74, -24], .5], [at(3, 14), [84, 6], .4], [at(3, 16), [70, -40], .3]]]))], [at(4) - .35, stand(930, 654, 1, hands([[40, 62], []], [[86, -2], [[at(4, 8) + .3, [70, -50], .4]]]))],
      [m.glide, (t) => { const q = clamp((t - m.glide) / 2.5), e = ease(q), b = Math.abs(Math.sin(t * 6)); return { l: "floor", x: lerp(930, 306, e), y: 654 - Math.sin(q * Math.PI) * 14, dir: q > .3 && q < .6 ? turning(-Math.cos((q - .3) / .3 * Math.PI * 2)) : -1, step: .7 * (1 - q * .8), stride: t * 8, hop: b * 14 * (1 - q), lean: Math.sin(t * 6) * 6 * (1 - q), near: [-56, lerp(-50, 60, Math.max(0, q * 3 - 2))], far: [74, -40 + Math.sin(t * 6) * 20] }; }], [m.glide + 2.5, stand(306, 654, -1, hands([N0, []], [[74, -40], [[at(5, 2), [88, -16], .4], [end(5) + .2, [60, 30], .5]]]))],
      [m.out1 - .2, walk(306, 392, 654, m.out1 - .2, .7, { dir: -1, near: N0, far: [60, 20] })], [m.out1 + .5, stand(392, 654, -1, hands([N0, []], [[60, 20], [[at(7), [50, -20], .2], [at(7, 4), F0, .5]]]))], [end(7) + .15, pair(0, 330, 654, 80)], [m.m1, away], [m.n2, pair(0, 262, 652, 78)], [m.m2, away], [m.n3, pair(0, 232, 652, 74)], [m.m3, away],
      [m.n4, stand(930, 654, 1, hands([[30, 70], []], [[40, 60], [[at(16, 4), [86, -2], .5], [at(16, 7), [70, -50], .4]]]))], [m.on4 + .5, walk(930, 306, 654, m.on4 + .5, 2.6, { near: [-40, -20], far: [74, -40], hop: 0 })], [at(17) - .3, d4.Wanda], [m.light, stuck("Wanda")], [m.go, dash("Wanda", 500, 664, 1)], [m.go + 1, stand(500, 664, -1, hands([N0, []], [[40, 40], [[at(21, 4), [66, -44], .4]]]))], [m.m4, stand(790, 650, -1, { near: [30, -52], far: [64, -46] })], [m.street, away], [m.after, stand(700, 660, -1, hands([N0, []], [F0, [[at(28, 1), [66, 10], .4], [at(28, 4), [84, -12], .3], [end(28), F0, .5]]]))], [m.a29, away], [m.b29, hang("Wanda", "king")], [m.c29, away], [m.last, pair(0, 330, 640, 96, B, 1.1)]],
    Koenig: [[0, hang("Koenig", "king")], [m.stand, (t) => ({ ...hang("Koenig", "king")(), still: 0, y: 446 - ease(clamp((t - m.stand - .4) / .7)) * 34 })], [m.out1, climb("Koenig", m.out1, "king", 218, 654, 1)], [m.out1 + .95, stand(218, 654, 1, hands([N0, [[at(7), [-50, -30], .2], [at(7, 4), [30, 40], .4], [at(7, 8), [-40, 40], .3]]], [[70, -40], [[at(7, 2), [84, -10], .3], [at(7, 4), [50, 40], .4], [at(7, 8), [76, -36], .3], [end(7), [84, -10], .3]]]))], [end(7) + .15, pair(1, 330, 654, 80)], [m.m1, hang("Koenig", "king")], [m.n2, pair(1, 262, 652, 78)], [m.m2, hang("Koenig", "king")], [m.n3, pair(1, 232, 652, 74)], [m.m3, hang("Koenig", "king")],
      [m.k4, climb("Koenig", m.k4, "king", 200, 652, 1)], [m.k4 + .95, solo(200, 652, 20, 1.4)], [at(17) - .3, d4.Koenig], [m.light, stuck("Koenig")], [at(19), (t) => ({ ...stuck("Koenig")(t), near: [-60, -50 + Math.sin(t * 15) * 12], far: [80, -30 + Math.sin(t * 15) * 12] })], [m.go, dash("Koenig", 392, 644, 1)], [m.go + 1, leap("Koenig", m.go + 1, 392, 644, "sea", 1)], [m.go + 1.75, hang("Koenig", "sea")], [m.a29, hang("Koenig", "meadow")], [m.b29, hang("Koenig", "sea")], [m.c29, away], [m.day30, hang("Koenig", "king")], [m.last, pair(1, 330, 640, 96, B, 1.1)]],
    Fischer: [[0, hang("Fischer", "sea")], [m.out2, climb("Fischer", m.out2, "sea", 520, 656, 1)], [m.out2 + .95, solo(540, 656, 34, .3)], [m.m2, hang("Fischer", "sea")], [m.n3, solo(452, 656, 26, .3)], [m.m3, hang("Fischer", "sea")], [m.f4, climb("Fischer", m.f4, "sea", 446, 656, 1)], [m.f4 + .95, d4.Fischer], [m.light, stuck("Fischer")], [m.go, dash("Fischer", 640, 640, 1)], [m.go + 1.05, leap("Fischer", m.go + 1.05, 640, 640, "meadow", 1)], [m.go + 1.8, hang("Fischer", "meadow")], [m.a29, hang("Fischer", "king")], [m.b29, away], [m.c29, hang("Fischer", "meadow")], [m.day30, hang("Fischer", "sea")], [m.last, pair(1, 950, 640, 96, B, 1.1, 1.1)]],
    Kuh: [[0, hang("Kuh", "meadow")], [m.out3, climb("Kuh", m.out3, "meadow", 700, 650, 1)], [m.out3 + .95, jig(700, 650, 30)], [m.m3, hang("Kuh", "meadow")], [m.c4, climb("Kuh", m.c4, "meadow", 616, 650, 1)], [m.c4 + .95, d4.Kuh], [m.light, stuck("Kuh")], [m.go, dash("Kuh", 262, 668, -1)], [m.go + 1.15, leap("Kuh", m.go + 1.15, 262, 668, "king", -1)], [m.go + 1.9, hang("Kuh", "king")], [m.a29, hang("Kuh", "sea")], [m.b29, hang("Kuh", "meadow")], [m.c29, hang("Kuh", "sea")], [m.day30, hang("Kuh", "meadow")], [m.last, jig(640, 684, 40, B, .95)]],
    Direktorin: [[0, away], [m.day0, (t) => ({ l: "in_street", x: 500, y: 594, s: .6, dir: t < m.day0 + 1.5 ? -1 : 1, near: [-20, 50], far: [24, 50] })], [m.talk, away], [m.m1, walk(900, 336, 656, m.m1 + .9, 2.9, hands([N0, []], [F0, [[at(9, 1), [60, -30], .4], [at(9, 4), [88, -24], .3]]]))], [m.n2, away], [m.m2, stand(556, 654, -1, hands([[-44, 40], []], [[64, 30], [[at(11), F0, .4], [at(11, 2), [84, -10], .4], [end(11), [50, 20], .5]]]))], [m.n3, away], [m.m3, (t) => ({ ...stand(t < at(14) - .15 ? 620 : 470, 656, -1, hands([[24, 66], [[at(14), [-30, 62], .2], [at(14, 3), [-34, 54], .3]]], [[40, 60], [[at(14), [60, -40], .2], [at(14, 2), [70, 30], .15], [at(14, 5), [80, 60], .3], [at(14, 7), [66, 84], .15]]]))(t), hop: Math.sin(clamp((t - at(14, 2)) / .25) * Math.PI) * 10 })],
      [m.n4, (t) => ({ l: "behind", x: 812 - ease(clamp((t - at(15, 2)) / .8)) * 34 + Math.sin(t * 1.3) * 7, y: 606, dir: -1, near: [20, 60], far: [30, 40] })], [m.light - .9, (t) => ({ l: "behind", x: 800, y: 606, dir: -1, near: [20, 60], far: [30, 10] })], [m.light + .1, walk(880, 830, 640, m.light + .1, .5, hands([[-36, 56], []], [[80, -30], [[at(18, 2), [88, -8], .3], [at(20), [40, 30], .4]]]))], [m.m4, stand(620, 622, -1, hands([[30, 40], [[at(25, 9), [-20, 60], .3]]], [[56, -42], [[at(25, 9), [30, 40], .3]]]))], [at(25, 9), (t) => ({ ...stand(620, 622, -1, { near: [-20, 60], far: [30, 40] })(t), ...laughing(at(25, 10), m.street)(t) })], [m.street, away],
      [m.after, stand(510, 656, 1, hands([N0, [[at(27, 8), [40, 30], .3]]], [[60, 0], [[at(27, 2), [82, -38], .4], [at(27, 8), [80, 4], .3], [end(27) + .2, F0, .5]]]))], [m.a29, away], [m.c29, hang("Direktorin", "king")], [m.day30, away], [m.last, pair(0, 950, 640, 96, B, 1.14, 1.1)]],
    Kind: [[0, away], [at(23) - .2, walk(1330, 300, 676, at(23) - .2, 4.5, { near: N0, far: F0 })], [at(24) - .2, (t) => ({ ...stand(300, 676, -1, hands([N0, [[at(25, 2), [30, 30], .3]]], [F0, [[at(24, 1), [88, -46], .3], [at(25, 1), [40, 30], .4]]]))(t), ...laughing(at(25, 2), at(25, 2) + 1.9)(t) })], [m.street, (t) => ({ l: "in_street", x: 640, y: 660, s: .46, dir: -1, hop: Math.max(0, Math.sin(t * 6)) * 12, near: N0, far: [70, -40] })], [m.after, away]],
    Mutter: [[0, away], [at(23) - .2, walk(1420, 412, 660, at(23) - .1, 4.6, { near: N0, far: F0 })], [at(24) - .1, (t) => ({ ...stand(412, 660, -1, hands([N0, []], [F0, [[at(25, 4), [34, 40], .3]]]))(t), ...laughing(at(25, 5), at(25, 5) + 1.9)(t) })], [m.street, (t) => ({ l: "in_street", x: 712, y: 650, s: .66, dir: -1, near: N0, far: F0 })], [m.after, away]]
  };
  QUEUE.forEach((w, i) => { plan[w] = [[0, away], [m.street, (t) => ({ l: "in_street", x: [800, 1060, 1150, 1240][i], y: [664, 652, 668, 654][i], s: LOOKS[w].size * .8, dir: -1, near: N0, far: i % 2 ? [60, -20 + 14 * Math.sin(t * 4)] : F0, hop: Math.max(0, Math.sin(t * 5 + i * 2)) * 7 })], [m.after, i < 2 ? stand([236, 340][i], 634, -1, (t) => ({ hop: Math.max(0, Math.sin(t * 4 + i * 2)) * 5, far: i ? [78, -40] : F0 })) : away], [m.a29, away]]; });

  /* ---- the camera; b() takes places inside the ballroom ---- */
  const b = (x, y, z) => [place.BALL.cx - 152 + x * place.BALL.k, P.ball.y + y * place.BALL.k, z / place.BALL.k];
  const camera = track([560, 360, 1.05], [
    [.2, [520, 400, 1.25], 5], [m.in1, [860, 420, 1.35], 0], [m.in1 + .3, [620, 400, 1.3], 3.6], [at(2) - .2, [640, 360, 1.02], .9], [at(2, 6) - .15, [210, 300, 1.7], 0], [at(2, 6) - .1, [150, 262, 2.1], .8], [at(2, 8) - .1, [392, 262, 2.1], .55], [at(2, 10) - .1, [646, 262, 2.1], .55], [at(2, 13) - .1, [1032, 246, 2.9], .7],
    [m.day0, [540, 400, 1.15], 0], [m.day0 + .2, [520, 430, 1.4], 2.6], [m.talk, [600, 400, 1.35], 0], [at(3, 12), [590, 360, 1.6], 1.5], [at(4) - .35, [980, 440, 1.6], 0], [at(4, 7), [960, 430, 1.5], .8], [m.glide, [640, 420, 1.25], 1.4], [m.glide + 1.2, [290, 390, 1.45], 1.5], [m.stand, [230, 340, 1.5], .8], [m.out1, [270, 410, 1.4], .7], [at(7) - .1, [260, 440, 1.75], .4], [end(7), [340, 420, 1.35], 1],
    [m.m1, [420, 380, 1.3], 0], [at(8, 1), [330, 370, 1.35], 1.6], [at(8, 9) - .1, [180, 250, 2.5], .8], [at(9) - .15, [290, 400, 1.7], 0], [m.n2, [330, 400, 1.3], 0], [m.out2 - .1, [430, 390, 1.3], .6], [m.m2, [450, 470, 1.35], 0], [at(10, 14), [450, 540, 1.6], 1], [at(11) - .12, [480, 360, 1.6], 0], [at(11, 2), [500, 390, 1.75], 1.5],
    [m.n3, [460, 400, 1.2], 0], [m.out3, [560, 400, 1.2], .7], [at(12, 8), [620, 430, 1.35], .8], [m.m3, [420, 380, 1.25], 0], [at(13, 2), [156, 262, 2.9], 1.3], [at(14) - .15, [460, 420, 1.7], 0], [at(14, 3), [450, 380, 1.45], .8],
    [m.n4, [800, 390, 1.25], 0], [at(15, 5), [790, 400, 1.75], 1.4], [at(16) - .2, [900, 420, 1.45], .9], [at(16, 7), [440, 390, 1.22], .8], [at(17) - .1, [430, 420, 1.35], .6], [at(17, 3), [470, 420, 1.2], 1.6], [m.light, [560, 400, 1.1], 0], [at(18) - .1, [860, 420, 1.7], 0], [at(19) - .1, [360, 430, 1.35], 0], [m.go, [420, 390, 1.15], .5], [m.land + .3, [400, 380, 1.2], .8],
    [at(21) - .1, [392, 262, 2], .9], [at(21, 3), [640, 262, 2], .8], [at(22) - .25, [500, 440, 1.8], 0], [at(22, 2) - .05, [156, 250, 2.1], .7], [at(22, 7), [156, 250, 2.5], 1.2], [m.m4, [640, 390, 1.1], 0], [at(23, 6) - .2, [900, 440, 1.35], .7], [at(23, 8), [420, 420, 1.3], 2.2], [at(24) - .1, [250, 400, 1.5], .6], [at(24, 3), [200, 340, 1.55], .8], [at(25) - .1, [330, 500, 1.8], 0], [at(25, 3), [370, 440, 1.7], .5], [at(25, 7), [520, 410, 1.6], .9],
    [m.street, [560, 420, 1.12], 0], [at(26, 3), [780, 430, 1.15], 2.6], [at(26, 9), [440, 440, 1.3], 1.4], [m.after, [560, 410, 1.35], 0], [at(27, 3), [590, 410, 1.6], 1.4], [at(28) - .12, [700, 420, 1.95], 0], [m.a29, [398, 262, 1.62], 0], [m.c29 + .2, [330, 256, 1.85], 1], [m.day30, [800, 340, 1.2], 0], [at(30, 1), [1020, 260, 2], 1.4], [at(30, 7), [1032, 246, 3], 1.2],
    [m.last, [640, 372, 1.06], 0], [m.zoom - .3, b(640, 360, 1), 2.3], [at(32) - 1, b(850, 400, 1.5), 1.1], [end(32) + .5, b(640, 400, 1.12), 1.4], [m.backOut, [860, 330, 1.5], 3.2]
  ]);
  const flips = [m.in1, m.day0, m.talk, at(4) - .35, m.m1, m.n2, m.m2, m.n3, m.m3, m.n4, m.m4, m.street, m.after, m.a29, m.b29, m.c29, m.day30, m.last], cut = track(0, flips.flatMap((c) => { const k = [m.a29, m.b29, m.c29].includes(c); return [[c - (k ? .08 : .14), k ? .7 : 1, k ? .07 : .13], [c + .02, 0, .24]]; }));
  const lit = track(0, [[m.last, 1, 0]]), dusk = (c) => isNight(c + .05);
  const labels = [
    { at: at(4, 5) - .1, text: "das Radio", x: 1040, y: 594, up: false, until: 1.3 }, { at: at(8, 11), text: "die Krone", x: 168, y: 176, up: true, until: 1.2 }, { at: at(15, 9) - .1, text: "die Säule", x: 812, y: 250, up: true, until: 1.3 }, { at: at(22, 7) - .1, text: "der Thron", x: 150, y: 372, up: false, until: 1.4 }
  ];

  const pose = Object.fromEntries(PEOPLE.map((w) => [w, toonPuppet(svg, w, LOOKS[w])])), poseCow = cowPuppet(svg), alive = place.alive(n, api.calm), drops = [...n.drips.children];
  n.grass.style.display = "none";
  const glow = (t) => (t < m.day0 ? 1 : 0);
  let order = "";

  return function render(t) {
    const held = api.calm ? flips.concat(0).filter((c) => c <= t).pop() + .01 : t, dark = isNight(t), street = t < m.in1 || between(t, m.day0, m.talk) || between(t, m.street, m.after);
    let [cx, cy, z] = camera(held); const hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    const heavy = between(t, m.out3 + 1.2, m.m3) && !api.calm ? Math.pow(1 - bounce(t), 4) : 0;
    n.world.setAttribute("transform", "translate(640," + f(360 + heavy * 9) + ") scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    alive(t, { light: dark ? track(.1, [[at(2, 6) - .15, .6, 0], [m.day0, .1, 0]])(t) : 1, set: t > at(4) - .35, ball: lit(t), radio: music(t), notes: z < 2.4, street, door: between(t, m.street, m.after) ? 1 : 0, glow: 0 }); show("muPoster", between(t, m.street, m.after));
    ["king", "sea", "meadow", "ball"].forEach((k, i) => n["frame_" + k].setAttribute("transform", heavy ? "translate(0," + f(heavy * (i % 2 ? 4 : 7)) + ")" : ""));

    /* everybody */
    const here = [], where = {}; let torch = null;
    ALL.forEach((w) => {
      const keys = plan[w], s = keys.filter((k) => k[0] <= t).pop()[1](t), on = !!s && (s.l === "in_street") === street; show("is" + w, on); if (!on) return;
      const e = n["is" + w], layer = n[s.l]; if (e.parentNode !== layer) { layer.appendChild(e); order = ""; }
      const p = api.life(VOICE[w] || w, faces[w], t); if (s.still) { const q = faces[w]; p.eyes = t < m.ask || w !== "Koenig" && t < m.out2 ? 1 : p.eyes; p.tilt = q.tilt(t) + (t > m.m4 ? Math.sin(t * 1.3 + w.length) * 2 : 0); }
      const tiltAdd = s.tiltAdd || 0, lean = (s.lean || 0) + p.lean, size = s.s || SIZE(w); where[w] = s;
      Object.assign(p, { x: s.x, y: s.y, dir: s.dir, hop: s.hop || 0, step: s.step || 0, stride: s.stride || 0, lean, tilt: p.tilt + tiltAdd, near: s.near || N0, far: s.far || F0, hat: 0, scarf: 0, asleep: 1 });
      if (s.l === "floor") here.push([w, s.y]);
      if (w === "Kuh") return poseCow({ ...p, size, sit: s.sit, up: s.up, swing: s.swing, wag: s.wag == null ? Math.sin(t * 1.7) * .7 : s.wag, open: s.open || (between(t, end(22) + .1, end(22) + 1.1) ? .6 : 0), crown: between(t, m.land + .35, m.a29) ? 1 : 0 });
      const out = pose[w](p), k = size / LOOKS[w].size, q = e.firstElementChild; if (Math.abs(k - 1) > .001) q.setAttribute("transform", q.getAttribute("transform").replace(/scale\(([-\d.]+),([-\d.]+)\)/, (_, a, c) => "scale(" + (a * k).toFixed(4) + "," + (c * k).toFixed(4) + ")"));
      if (w === "Wanda" && between(t, m.in1, m.day0)) torch = out.far;
    });
    /* whoever stands further down is in front */
    const now = here.sort((a, c) => a[1] - c[1]).map((h) => h[0]).join(); if (now !== order) { here.forEach(([w]) => n.floor.appendChild(n["is" + w])); order = now; }

    /* crowns */
    const fly = clamp((t - m.go - 1.05) / 1.25), flying = t >= m.go + 1.05 && t < m.land + .35; show("crownK", t < m.go + 1.05 || t >= m.a29 && t < m.c29 || t >= m.day30); show("crownD", between(t, m.c29, m.day30)); show("loose", flying);
    n.crownK.setAttribute("transform", dark && t > m.out1 || t < m.m1 || t > m.day30 ? "translate(2,-62)" : "translate(16,-58) rotate(21)");
    if (flying) n.loose.setAttribute("transform", "translate(" + f(lerp(400, 155, fly)) + "," + f(lerp(352, 206, fly) - Math.sin(fly * Math.PI) * 110) + ") rotate(" + f(fly * -353 + 0) + ") scale(.66)");
    show("grass", between(t, m.m3, m.n4));

    /* water, torch, leaf */
    show("puddles", between(t, m.m2, m.n3)); const wet = between(t, m.m2, m.n3) || between(t, m.out2 + .2, m.m2); show("drips", wet && !api.calm);
    if (wet) drops.forEach((e, i) => { const q = (t * .9 + i * .21) % 1, sea = t >= m.m2, fx = sea ? 300 + i * 46 : (where.Fischer ? where.Fischer.x : 500) - 50 + i * 26, y0 = sea ? 420 : 520, y1 = sea ? 606 : 660; e.setAttribute("transform", "translate(" + f(fx) + "," + f(lerp(y0, y1, q * q)) + ")"); e.setAttribute("opacity", f(1 - q * q * q)); });
    show("torch", !!torch); if (torch) n.torch.setAttribute("transform", "translate(" + f(torch[0] - 14) + "," + f(torch[1]) + ") rotate(" + f(8 * Math.sin(t * 1.1)) + ")");
    const lf = between(t, m.day0, m.talk); show("leaf", lf); if (lf) { const q = (t - m.day0) / (m.talk - m.day0); n.leaf.setAttribute("transform", "translate(" + f(260 + q * 620) + "," + f(660 - Math.abs(Math.sin(q * 9)) * 44) + ") rotate(" + f(q * 800) + ")"); }

    const black = cut(t), next = flips.find((c) => c > t - .3) || 0; const night = dusk(next); show("cut", black > .01 && !night); show("black", black > .01 && night); n.cut.setAttribute("opacity", f(black)); n.black.setAttribute("opacity", f(black));
    const l = labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
