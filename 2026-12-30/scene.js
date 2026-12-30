/*
 * Im ersten Stock.
 *
 * Two people on the phone, both "im ersten Stock", and neither sees the other. The card shows how
 * floors are counted here and in America; then both houses are cut open, and there is the real reason.
 */

import { figure, puppet, dress } from "../engine/cast.js";
import { toon, toonPuppet } from "../engine/toons.js";
import { track, lerp } from "../engine/timeline.js";
import * as block from "../engine/places/officeblock.js";

export const gaps = { 1: 1.8, 2: .5, 3: .6, 4: .5, 5: .7, 6: .9, 7: .9, 8: 5.6, 9: .5, 10: 1.2, 11: .9, 12: 2.4, 13: .7, 14: .6, 15: .7 };
export const tail = 7.5;
export const extras = [];
export const words = [
  ["der Aufzug", "lift, elevator"], ["das Erdgeschoss", "ground floor"], ["der erste Stock", "first floor (one floor up)"], ["die Treppe, eine Treppe höher", "stairs, one flight up"], ["Wo? Im ersten Stock. Am Fenster.", "Where (at)? On the first floor. By the window."], ["Wohin? In den ersten Stock. Ans Fenster.", "Where (to)? To the first floor. To the window."], ["gegenüber", "opposite, across the street"], ["mitbringen (Bring sie mit!)", "to bring along (Bring her with you!)"],
  ["Entschuldigung, wohin muss ich?", "Excuse me, where do I need to go?"], ["Ich bin schon da!", "I'm already here!"], ["Auf die andere Straßenseite.", "Across the street."]
];

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"', YELLOW = { top: "#e0b02c", topLit: "#f7d468", topDark: "#9a7212", topFar: "#c4961f" };
/* The moose on her jumper, which she has worn since yesterday. */
const MOOSE = '<path d="M-14,-22C-22,-46 -46,-34 -52,-52M-34,-41L-40,-58M-24,-36L-22,-56M14,-22C22,-46 46,-34 52,-52M34,-41L40,-58M24,-36L22,-56" fill="none" stroke="#6b3f22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20,-18L-40,-22Q-38,-8 -22,-8ZM20,-18L40,-22Q38,-8 22,-8Z" fill="#8a5630"/><path d="M-22,-18C-22,-32 22,-32 22,-18C22,-4 26,8 28,22C28,44 -28,44 -28,22C-26,8 -22,-4 -22,-18Z" fill="#a0683c" stroke="#6b3f22" stroke-width="3"/><circle cx="-9" cy="-10" r="6" fill="#fff"/><circle cx="9" cy="-10" r="6" fill="#fff"/><circle cx="-8" cy="-9" r="3" fill="#2a1a14"/><circle cx="8" cy="-9" r="3" fill="#2a1a14"/><circle cy="18" r="13" fill="#d6382e"/><circle cx="-4" cy="13" r="4" fill="#fff" opacity=".75"/><path d="M-12,34Q0,40 12,34" fill="none" stroke="#6b3f22" stroke-width="3" stroke-linecap="round"/>';
const PHONE = '<g><path d="M-20,-46Q-20,-52 -14,-52H14Q20,-52 20,-46V38Q20,44 14,44H-14Q-20,44 -20,38Z" fill="#23293a" stroke="#0f131d" stroke-width="3"/><path d="M-16,-46V38" stroke="#7fb4e0" stroke-width="3" opacity=".8"/><rect x="-12" y="-45" width="17" height="21" rx="5" fill="#3a4258"/><circle cx="-6" cy="-39" r="3.500" fill="#0c0f16"/><circle cx="-1" cy="-30" r="3.500" fill="#0c0f16"/></g>';

const plain = { hip: -76, blush: "#c9604a", scarf: "#0000", hat: "#0000", hatDark: "#0000" };
const SMALL = {
  Jonas: { ...plain, size: .48, skin: "#b98359", hair: "#1d1715", style: "short", coat: "#426485", dark: "#263f58", lit: "#7f9fbd", trim: "#395875", trousers: "#343a45", boots: "#2a2622", hand: "#b98359", scarf: "#e2ddd0" },
  Lena: { ...plain, size: .46, skin: "#c58d66", hair: "#2a1814", style: "long", fringe: false, coat: "#e8b830", dark: "#9a7212", lit: "#f7dc80", trim: "#f7d468", trousers: "#30384d", boots: "#5a2c3a", hand: "#c58d66", scarf: "#a0683c" },
  "Frau Vega": { ...plain, size: .47, skin: "#c98f68", hair: "#c9c4c0", style: "bun", glasses: true, fringe: false, coat: "#c23b4a", dark: "#7d1f2c", lit: "#ee8a92", trim: "#ffd27a", trousers: "#3a3350", boots: "#3a2622", hand: "#c98f68", scarf: "#ffd27a" }
};
const FARS = { JonasFar: { ...SMALL.Jonas, size: .33 }, LenaFar: { ...SMALL.Lena, size: .32 } };
const CASTLIST = Object.keys(SMALL);
const BAG = '<path d="M-20,-22V-34Q0,-54 20,-34V-22" fill="none" stroke="#5d3a22" stroke-width="6"/><path d="M-30,-24H30L25,26H-25Z" fill="#a8683a" stroke="#5d3a22" stroke-width="3"/><text y="10" font-size="22" text-anchor="middle" fill="#fff3d6" ' + FONT + '>ABC</text>';

/* ---- the card ---- */
const row = (key, side, y, text, tone) => '<g data-s="' + key + '"><path d="M' + side * 116 + "," + (y - 42) + "h" + side * 26 + '" stroke="#6b7480" stroke-width="4"/><g transform="translate(' + side * 232 + "," + (y - 42) + ')"><rect x="-92" y="-25" width="184" height="50" rx="10" fill="' + tone + '"/><text y="10" font-size="28" text-anchor="middle" fill="#fff" ' + FONT + '>' + text + '</text></g></g>';
const flag = (x, name, tone) => '<text x="' + x + '" y="-358" font-size="29" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + name + '</text>';
const CARD = '<g data-s="card"><rect x="-352" y="-420" width="704" height="464" rx="26" fill="#fffdf8"/>' + block.HOUSE("lvl") + flag(-236, "Deutschland", "#2c5d8a") + ["Erdgeschoss", "1. Stock", "2. Stock", "3. Stock"].map((w, i) => row("de" + i, -1, i * -84, w, i === 0 ? "#b5622a" : "#2c5d8a")).join("") + '<g data-s="usa">' + flag(236, "Amerika", "#8a3b52") + ["1st floor", "2nd floor", "3rd floor", "4th floor"].map((w, i) => row("us" + i, 1, i * -84, w, "#8a3b52")).join("") + '</g><g data-s="step"><path d="M150,-34h34v-22h22v-22h22v-22h22v-22h22" fill="none" stroke="#b5622a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M190,-108L238,-150M238,-150l-24,2M238,-150l-3,24" fill="none" stroke="#2f7d5a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><text x="226" y="-4" font-size="26" text-anchor="middle" fill="#b5622a" ' + FONT + '>eine Treppe</text></g></g>';

/* From one house to the other: down, over the street, up. */
const ROUTE = [[430, 400], [430, 596], [640, 596], [900, 596], [900, 420]], LEGS = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])), LONG = LEGS.reduce((a, c) => a + c, 0);

const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
const her = figure("Lena", -1), him = figure("Jonas", 1);
export function draw() {
  const wide = (k) => '<clipPath id="ofPanel' + k + '"><rect data-s="rect' + k + '" y="0" height="720" width="1280"/></clipPath>';
  const mini = (k, l, name = k) => toon(name, l);
  return '<defs>' + block.PAINT + wide("J") + wide("L") + wide("S") + '</defs>' +
    '<g data-s="panelL" clip-path="url(#ofPanelL)">' + g("worldL", block.HALL9(g("farJ", mini("JonasFar", FARS.JonasFar))) + her.back + g("phoneL", PHONE) + her.armF + her.armN + block.GLOW + g("labelL", "")) + '</g>' +
    '<g data-s="panelJ" clip-path="url(#ofPanelJ)">' + g("worldJ", g("lobby", block.LOBBY) + g("lift", block.LIFT) + g("hall", block.HALL8(mini("LenaFar", FARS.LenaFar))) + him.back + g("phoneJ", PHONE) + him.armF + him.armN + block.GLOW + g("labelJ", "")) + '</g>' +
    '<g data-s="panelS" clip-path="url(#ofPanelS)">' + g("worldS", block.STREET + g("car", '<path d="M-46,0q0,-26 20,-28l12,-20h32l16,20q16,2 16,28z" fill="#d6574a" stroke="#7d2420" stroke-width="3"/><path d="M-10,-28l8,-14h18l10,14z" fill="#cfe4f0"/><circle cx="-24" cy="0" r="10" fill="#23262f"/><circle cx="28" cy="0" r="10" fill="#23262f"/>') +
      CASTLIST.map((k) => g("at" + k.replace(" ", ""), mini("Street" + k, SMALL[k]))).join("") + g("bag", BAG) + '<g data-s="route"><path data-s="line" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path data-s="line2" fill="none" stroke="#e0483a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path data-s="tip" d="M-20,-20L20,0L-20,20Z" fill="#e0483a" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>' + g("labelS", "")) + '</g>' +
    '<rect data-s="seam" x="635" width="10" height="720" fill="#fffdf8"/><rect data-s="dim" width="1280" height="720" fill="#141a2c"/>' + CARD + '<rect data-s="cut" width="1280" height="720" fill="#141a2c"/>';
}

function marks(T) {
  const at = T.at, end = T.end, ride = end(7) + .45;
  return { ride, press: ride + 1.1, up: ride + 2.1, out: ride + 3.2, card: at(5, 5) - .2, wrong: at(11, 7) - .15, vega: end(11) + .5, route: at(13, 0) - .1, asks: at(13, 10) - .2, run: at(15, 3), home: end(15) + .35 };
}
export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T);
  return {
    beds: [["office", 0, at(2) - .1, .12], ["street", at(2) - .1, at(5) - .1, .22], ["office", at(5) - .1, at(6) - .1, .12], ["street", at(6) - .1, at(7) - .1, .16], ["office", at(7) - .1, m.ride, .12], ["hum", m.ride, m.out, .3], ["office", m.out, m.wrong, .12], ["street", m.wrong, T.duration, .14]],
    cues: [["phone", .25, .22], ["dot", at(5, 6), .28], ["dot", at(5, 8), .28], ["dot", at(6, 7), .28], ["dot", at(6, 12), .28], ["slide", m.ride + .05, .3], ["click", m.press + .35, .5], ["ding", m.up + .5, .35], ["slide", m.out - .1, .35], ["dot", at(10, 4), .22], ["hop", at(11, 4), .16], ["dot", m.wrong + .25, .3], ["ding", m.vega, .22], ["slide", m.vega + .15, .22], ...[0, .35, .7].map((d) => ["paws", m.vega + .5 + d, .15]), ["dot", at(13, 3), .22], ["dot", at(13, 8), .28], ["bell", at(14, 4), .2], ["ding", m.home + 3, .25], ...[0, .4, .8, 1.2, 1.6].map((d) => ["paws", m.home + .2 + d, .22]), ["musicbox", m.home + 3.2, .12]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x)), smooth = (x) => { const p = clamp(x); return p * p * (3 - 2 * p); };
  const between = (t, a, b) => t >= a && t < b, show = (key, on) => { n[key].style.display = on ? "" : "none"; };

  /* Which pictures are to be seen: his (J), hers (L), both, or the street with both houses (S). */
  const shots = [[0, "L"], [at(2) - .12, "J"], [at(3) - .2, "B"], [at(4) - .12, "J"], [at(5) - .12, "L"], [at(6) - .12, "J"], [at(7) - .12, "L"], [m.ride, "J"], [at(9) - .15, "B"], [at(10) - .6, "J"], [at(11) - .12, "L"], [m.wrong, "S"], [m.asks, "J"], [at(14) - .12, "S"], [at(15) - .12, "L"], [m.home, "S"]];
  const shotAt = (t) => shots.filter((s) => s[0] <= t + .001).pop()[1];
  const placeJ = (t) => (t < m.ride + .55 ? "lobby" : t < m.out ? "lift" : "hall");

  const HANG = [-34, 300], TALK = [40, 150], PH = [176, 74], LOW = [128, 206];
  const J = {
    x: track(390, [[m.ride, 390, 0], [m.ride + .05, 290, .5], [m.ride + .55, 480, 0], [m.out, 330, 0], [m.out + .3, 470, 1.1], [at(10) - .5, 560, 1.1], [m.wrong, 720, 0]]), y: track(225, []), sit: track(0, []),
    lean: track(1, [[at(2), 4, .3], [at(2, 4), 0, .4], [at(3, 7), -3, .4], [at(4, 1), 4, .3], [end(4), 0, .4], [at(6), -4, .2], [at(6, 2), 2, .4], [m.press - .1, 7, .4], [m.press + .6, 0, .4], [at(8), 3, .3], [at(8, 8), -2, .3], [at(10) - .4, 5, .5], [at(10, 2), 7, .4], [at(10, 13), 3, .4], [m.asks, 3, 0], [at(13, 13), 6, .3]]),
    tilt: track(3, [[at(2), -6, .3], [at(2, 4), 5, .3], [at(2, 9), -3, .3], [at(3), 4, .3], [at(3, 7), -8, .3], [at(4), 8, .3], [at(4, 1), -4, .3], [at(4, 5), 5, .3], [at(4, 8), -4, .3], [at(6), -9, .15], [at(6, 2), 6, .3], [at(6, 7), -5, .3], [at(6, 14), 9, .3], [m.press, 4, .3], [m.up, -8, .4], [m.out, 0, .2], [at(8), -5, .3], [at(8, 4), 7, .3], [at(8, 8), -8, .3], [at(9), 4, .3], [at(10), 7, .3], [at(10, 4), -4, .3], [at(10, 10), 6, .3], [at(10, 14), -7, .3], [m.asks, -5, 0], [at(13, 11), 6, .3], [end(13), -3, .4]]),
    turn: track(.75, []), lookX: track(.7, [[at(3, 7), .1, .4], [at(3, 9), .9, .4], [at(4), 1, .3], [at(6), .8, .2], [at(8, 8), .1, .4], [at(8, 10), .9, .3], [at(10) - .4, 1, .3]]), lookY: track(.35, [[at(2, 4), 0, .3], [at(3, 7), -.3, .3], [at(4, 1), 0, .3], [at(4, 8), .3, .3], [at(6, 2), -.3, .4], [at(6, 6), .3, .3], [m.press - .3, .3, .2], [m.press + .6, -.9, .3], [m.out, 0, .3], [at(8, 8), -.2, .3], [at(9), .4, .3], [at(10) - .3, -.1, .3], [m.asks, .1, 0]]),
    brow: track(.7, [[at(3, 7), 1.5, .3], [at(4), .4, .3], [at(4, 6), 1.2, .3], [at(6), 1.9, .15], [at(6, 3), 1, .3], [at(6, 11), 1.4, .3], [m.press, .8, .3], [at(8, 4), 1.4, .3], [at(8, 8), 1.6, .3], [at(10), .4, .3], [at(10, 5), 1.7, .3], [at(10, 13), 2, .2], [m.asks, 1.3, 0], [end(13), 1.2, .3]]),
    frown: track(-.3, [[at(3, 7), .3, .3], [at(4), .6, .3], [at(4, 6), .1, .3], [at(6), -.8, .15], [at(6, 6), -.3, .3], [at(8, 8), .3, .3], [at(10), .5, .3], [at(10, 5), -.5, .3], [m.asks, -.4, 0]]),
    smile: track(.8, [[at(3, 7), .2, .3], [at(4), 0, .3], [at(6), .5, .2], [at(6, 3), .8, .3], [m.press + .6, .6, .3], [at(8), 1, .3], [at(8, 8), .2, .3], [at(10), .1, .3], [at(10, 10), .9, .3], [m.asks, .9, 0]]), eyes: track(1, [[at(6), 1.25, .15], [at(6, 2), 1, .3], [at(10, 4), 1.15, .3], [at(10), .85, .3]]),
    handN: track(HANG, [[at(2), TALK, .3], [at(2, 3), HANG, .5], [at(2, 9), [30, 160], .3], [end(2), HANG, .5], [at(4, 1), TALK, .3], [at(4, 6), [48, 120], .3], [end(4), HANG, .5], [at(6), [40, 118], .2], [at(6, 2), HANG, .5], [at(6, 11), [36, 170], .3], [end(6), HANG, .5], [m.press - .5, [150, 100], .4], [m.press - .05, [186, 62], .3], [m.press + .55, HANG, .6], [at(8, 1), TALK, .3], [at(8, 6), HANG, .5], [at(8, 9), [30, 140], .3], [end(8), HANG, .5], [at(10, 3), TALK, .3], [at(10, 7), HANG, .5], [at(10, 10), [42, 128], .3], [end(10), HANG, .5], [m.asks, TALK, 0], [at(13, 13), [50, 126], .3], [end(13), HANG, .5]]),
    handF: track(PH, [[m.press - .6, LOW, .4], [m.out, PH, .6], [m.asks, LOW, 0]])
  };
  const L = {
    x: track(790, [[at(7) - .12, 720, 0]]), y: track(225, []), sit: track(0, []),
    lean: track(1, [[at(1), 5, .3], [at(1, 4), 1, .4], [at(3), 5, .3], [at(3, 7), -2, .4], [at(5), 6, .2], [at(5, 7), 1, .4], [at(7), 5, .3], [at(7, 9), 0, .4], [at(9, 6), 5, .3], [at(11), 1, .3], [at(11, 3), 6, .3], [at(15), 7, .2], [at(15, 7), 2, .4]]),
    tilt: track(3, [[at(1), -7, .3], [at(1, 2), 6, .3], [at(1, 5), -4, .3], [at(1, 8), 7, .3], [at(2), 3, .4], [at(3), 8, .3], [at(3, 3), -4, .3], [at(3, 7), 7, .3], [at(5), 10, .15], [at(5, 2), -5, .3], [at(5, 6), 6, .3], [at(5, 11), -6, .3], [at(7), -7, .2], [at(7, 3), 6, .3], [at(7, 9), -3, .3], [at(9), 5, .3], [at(9, 6), -6, .3], [at(9, 10), 6, .3], [at(11), 9, .3], [at(11, 3), -7, .2], [at(15), -9, .15], [at(15, 2), 6, .3], [at(15, 5), -5, .3], [at(15, 8), 8, .3]]),
    turn: track(.75, []), lookX: track(.8, [[at(3, 7), .1, .3], [at(3, 10), .8, .3], [at(11), .7, .2]]), lookY: track(.35, [[at(1, 4), .1, .3], [at(3, 7), -.2, .3], [at(5), .4, .2], [at(7, 9), 0, .3], [at(9, 6), .3, .3], [at(11), 1, .2], [at(11, 3) - .1, -.1, .25], [at(15), .4, 0], [at(15, 7), 0, .3]]),
    brow: track(.7, [[at(1), 1.3, .3], [at(3), 1.7, .2], [at(3, 7), 1.2, .3], [at(5), 2, .15], [at(5, 6), 1.3, .3], [at(7), .4, .2], [at(7, 9), 1.1, .3], [at(9, 6), 1.4, .3], [at(11), 1.4, .3], [at(11, 3), 2, .2], [at(15), 2, .1], [at(15, 7), 1.4, .3]]),
    frown: track(-.2, [[at(1), .3, .3], [at(3), .4, .3], [at(5), -.2, .2], [at(7), .5, .3], [at(7, 9), -.2, .3], [at(11), .1, .2], [at(11, 3), -.8, .2], [at(15), -.8, .1]]), smile: track(.4, [[at(1), .1, .3], [at(3, 3), .3, .3], [at(5, 6), .7, .3], [at(7, 9), .8, .3], [at(11), .5, .2], [at(11, 3), 1.2, .2], [at(15), .7, .1], [at(15, 7), 1.2, .3]]), eyes: track(1, [[at(5), 1.2, .15], [at(5, 7), 1, .3], [at(11, 3), 1.25, .2], [at(15), 1.3, .1], [at(15, 3), 1.05, .3]]),
    handN: track(HANG, [[at(1), TALK, .3], [at(1, 4), HANG, .5], [at(1, 8), [44, 126], .3], [end(1), HANG, .5], [at(3, 3), TALK, .3], [at(3, 7), HANG, .5], [at(5), [44, 118], .2], [at(5, 3), HANG, .4], [at(5, 8), [40, 130], .3], [end(5), HANG, .5], [at(7), [46, 122], .2], [at(7, 4), TALK, .3], [at(7, 9), HANG, .5], [at(9, 6), [44, 126], .3], [end(9), HANG, .5], [at(11), [6, 214], .35], [at(11, 3), HANG, .4], [at(15), [44, 112], .15], [at(15, 3), HANG, .4], [at(15, 7), [42, 126], .3], [end(15), HANG, .5]]), handF: track(PH, [])
  };
  const camJ = track([560, 330, 1.2], [[at(2) - .12, [440, 330, 1.12], 0], [at(2, 5), [400, 310, 1.22], 1.6], [at(3) - .2, [450, 300, 1.2], 0], [at(4) - .12, [450, 270, 1.5], 0], [at(4, 3), [860, 350, 1.18], 1.2], [at(6) - .12, [450, 262, 1.55], 0], [m.ride, [400, 350, 1.05], 0], [m.ride + .55, [560, 290, 1.3], 0], [m.press - .3, [620, 280, 1.5], .8], [m.up, [620, 230, 1.55], .6], [m.out, [400, 340, 1.08], 0], [at(8) - .3, [500, 280, 1.4], 1], [at(9) - .15, [620, 290, 1.12], 0], [at(10) - .6, [720, 300, 1.2], 0], [at(10, 2), [960, 300, 2], .9], [at(10, 7), [1004, 306, 3], 1.4], [at(10, 11), [830, 290, 1.5], .6], [m.asks, [680, 270, 1.5], 0]]);
  const camL = track([800, 300, 1.25], [[.3, [790, 280, 1.4], 1.6], [at(3) - .2, [790, 300, 1.2], 0], [at(5) - .12, [770, 265, 1.6], 0], [at(7) - .12, [660, 280, 1.5], 0], [at(7, 9), [500, 320, 1.15], 1.4], [at(9) - .15, [650, 290, 1.12], 0], [at(11) - .12, [670, 300, 1.5], 0], [at(11, 3) - .1, [440, 300, 1.55], .4], [at(11, 4), [290, 306, 2.5], .7], [at(15) - .12, [700, 262, 1.55], 0]]);
  const camS = track([640, 360, 1], [[m.wrong, [640, 340, 1.01], 0], [m.vega - .1, [290, 362, 2.5], 1], [m.route, [640, 420, 1.2], .5], [at(14) - .12, [340, 366, 2.7], 0], [m.home, [640, 340, 1.01], 0], [m.home + 3, [960, 400, 1.45], 1.6]]);

  /* ---- small, in the street ---- */
  const REST = [12, 96], RESTF = [20, 94], CALL = [62, -30], zero = { y: 0, lean: 0, tilt: 0, lookX: 1, lookY: 0, brow: .5, worry: 0, smile: .6, eyes: 1, near: REST, far: RESTF };
  const act = (keys) => Object.fromEntries(Object.entries(zero).map(([k, v]) => [k, track(...(keys[k] || [v, []]))]));
  const VX = track(112, [[m.vega + .3, 306, 1.5], [m.home, 700, 0], [m.home + .05, 1168, 2.9], [m.home + 3.35, 1102, .7]]), JX = track(408, [[m.vega + .6, 398, .5], [m.home, 610, 0], [m.home + .05, 1168, 3.1], [m.home + 3.5, 1170, .3]]);
  const small = {
    Jonas: act({ far: [CALL, [[m.wrong + .3, [86, -50], .3], [m.vega, [60, 20], .4], [m.home, RESTF, 0], [m.home + 4, [40, 60], .3]]], brow: [1.4, []], tilt: [-3, [[at(12), 5, .4], [at(14, 2), -8, .3]]], smile: [.4, [[at(14, 2), 1, .3]]], eyes: [1, [[at(14, 4), 1.25, .2]]], lookY: [0, []] }),
    Lena: act({ far: [CALL, [[m.wrong + .5, [88, -40], .3], [m.home, CALL, 0], [m.home + 3.3, [66, -50], .3]]], brow: [1.4, []], smile: [.9, []] }),
    "Frau Vega": act({ tilt: [0, [[at(12), -7, .3], [at(12, 4), 5, .3], [at(13), -4, .4], [at(14), -8, .3], [at(14, 1), 7, .25], [at(14, 2), -5, .3], [at(14, 4), 5, .3]]], brow: [.8, [[at(12), 1.5, .3], [at(14, 2), 1.7, .3]]], worry: [.4, [[at(13), 0, .4]]], smile: [.4, [[at(14, 2), 1.2, .3]]], far: [RESTF, [[at(12, 1), [64, -10], .3], [end(12), RESTF, .4], [at(14), [50, -30], .3], [at(14, 2), [30, 20], .3], [end(14), RESTF, .4]]] })
  };

  const poseHim = puppet(svg, him), poseHer = puppet(svg, her), alive = block.alive(n, api.calm), minis = Object.fromEntries(CASTLIST.map((k) => [k, toonPuppet(svg, "Street" + k, SMALL[k])])), farJ = toonPuppet(svg, "JonasFar", FARS.JonasFar), farL = toonPuppet(svg, "LenaFar", FARS.LenaFar);
  dress(svg, "Lena", { top: YELLOW, print: '<g transform="translate(-2,140) scale(1.15)">' + MOOSE + '</g>' });
  const card = track(0, [[m.card, 1, .3], [end(5) + .35, 0, .25], [at(6, 6) - .1, 1, .3], [end(6) + .5, 0, .25]]), cuts = [m.ride + .55, m.out], cut = track(0, cuts.flatMap((c) => [[c - .16, 1, .15], [c + .02, 0, .25]]));
  const labels = [
    { on: "J", at: at(2, 12) - .1, text: "der Aufzug", x: 200, y: 330, up: true, until: 1.3 }, { on: "J", at: at(4, 5), text: "die Glastür", x: 1057, y: 330, up: true, until: 1.5 }, { on: "L", at: at(7, 12) - .1, text: "das Fenster", x: 380, y: 480, up: false, until: 1.3 }, { on: "S", at: at(14, 4), text: "die Lehrerin", x: 306, y: 458, up: false, until: 1.3 }
  ];
  const view = (key, cam, t, x0, x1) => { const [cx, cy, z] = cam(t), hw = (x1 - x0) / 2 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy)); n["world" + key].setAttribute("transform", "translate(" + (x0 + x1) / 2 + ",360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")"); n["rect" + key].setAttribute("x", x0); n["rect" + key].setAttribute("width", x1 - x0); return z; };
  const phone = (key, [x, y], dir) => n[key].setAttribute("transform", "translate(" + f(x + dir * 30) + "," + f(y - 18) + ") scale(" + dir + ",1) rotate(14)");

  return function render(t) {
    const quiet = api.calm ? shots.filter((s) => s[0] <= t).pop()[0] + .01 : t, shot = shotAt(t), both = shot === "B", zoom = { J: 1, L: 1, S: 1 };
    show("panelJ", shot === "J" || both); show("panelL", shot === "L" || both); show("panelS", shot === "S"); show("seam", both);
    zoom.J = view("J", camJ, quiet, 0, both ? 638 : 1280); zoom.L = view("L", camL, quiet, both ? 642 : 0, 1280); zoom.S = view("S", camS, quiet, 0, 1280);
    const where = placeJ(t); ["lobby", "lift", "hall"].forEach((k) => show(k, k === where));
    alive(t, { lobby: smooth((t - m.ride - .05) / .45) * (t < m.out ? 1 : 0), hall: smooth((t - m.out - .05) / .5) * (1 - smooth((t - m.out - 1.5) / .8)), floor: t > m.up + .4 ? 1 : 0, pressed: t > m.press + .3 && t < m.out });

    him.dir = t >= m.wrong ? -1 : 1;
    const a = api.life("Jonas", J, t), b = api.life("Lena", L, t); a.gripF = b.gripF = "hold"; a.gripN = between(t, m.press - .5, m.press + .5) ? "point" : "open"; b.gripN = "open";
    phone("phoneJ", poseHim(a).F, him.dir); phone("phoneL", poseHer(b).F, -1);

    /* each of them in the other one's window */
    const wave = Math.sin(t * 7) * 16, base = { step: 0, stride: 0, hop: 0, hat: 0, scarf: 0, lean: 0, tilt: 0, lookX: .6, lookY: 0, brow: .8, worry: 0, smile: .7, eyes: 1, mouth: [0, 0, 0] };
    farL({ ...base, x: block.VIEW8[0] + 6, y: block.VIEW8[1] + 26, dir: -1, tilt: Math.sin(t) * 3, near: REST, far: CALL }); farJ({ ...base, x: block.VIEW9[0] + 8, y: block.VIEW9[1] + 26, dir: 1, near: t > at(11, 3) ? [-60 + wave, -76] : REST, far: CALL, brow: 1.6 });

    n.farJ.style.display = t > at(9, 10) ? "" : "none";

    /* the street */
    if (shot === "S") {
      const go = t >= m.home, floorV = go && t < m.home + 3.1 ? 640 : 450, floorJ = go && t < m.home + 3.3 ? 640 : 450;
      CASTLIST.forEach((k) => {
        const key = "at" + k.replace(" ", ""), tx = k === "Lena" ? () => 880 : k === "Jonas" ? JX : VX, p = api.life(k, { ...small[k], x: tx }, t), v = (tx(t + .04) - tx(t - .04)) / .08, walks = Math.abs(v) > 5 && Math.abs(v) < 3000;
        p.x = tx(t); p.y = k === "Lena" ? 450 : k === "Jonas" ? floorJ : floorV; p.dir = k === "Lena" ? (t >= m.home + 2.8 ? 1 : -1) : k === "Jonas" ? (go ? (t > m.home + 3.4 ? -1 : 1) : t >= m.vega + .3 ? -1 : 1) : t > m.home + 3.2 ? -1 : 1;
        p.step = walks ? Math.min(1, Math.abs(v) / 90) : 0; p.stride = p.x * .1; p.hat = 0; p.scarf = 0; p.hop = k === "Lena" && t > m.home + 4.2 ? Math.abs(Math.sin((t - m.home) * 6)) * 26 * clamp(m.home + 6 - t) : 0;
        const inLift = go && (k === "Jonas" ? between(t, m.home + 2.95, m.home + 3.5) : k !== "Lena" && between(t, m.home + 2.8, m.home + 3.3)); show(key, !inLift && !(k === "Frau Vega" && t < m.vega + .25));
        const h = minis[k](p); if (k === "Frau Vega") { show("bag", n[key].style.display === ""); n.bag.setAttribute("transform", "translate(" + f(h.near[0]) + "," + f(h.near[1] + 16) + ") scale(.62)"); }
      });
      n.car.setAttribute("transform", "translate(" + (go ? 760 : 566) + ",704) scale(.8)");
      const p = between(t, m.route, m.asks) ? clamp((t - at(13, 0)) / (at(13, 9) - at(13, 0))) : 0; show("route", p > .01);
      if (p > .01) { let left = p * LONG, d = "M" + ROUTE[0].join(","), tip = ROUTE[0], ang = 90; LEGS.forEach((len, i) => { if (left <= 0) return; const q = Math.min(1, left / len); tip = [lerp(ROUTE[i][0], ROUTE[i + 1][0], q), lerp(ROUTE[i][1], ROUTE[i + 1][1], q)]; ang = Math.atan2(ROUTE[i + 1][1] - ROUTE[i][1], ROUTE[i + 1][0] - ROUTE[i][0]) * 180 / Math.PI; d += "L" + f(tip[0]) + "," + f(tip[1]); left -= len; }); n.line.setAttribute("d", d); n.line2.setAttribute("d", d); n.tip.setAttribute("transform", "translate(" + f(tip[0]) + "," + f(tip[1]) + ") rotate(" + f(ang) + ")"); }
    }

    /* laid over the picture */
    const c = card(t), us = t >= at(6) - .05; show("card", c > .01); show("dim", c > .01); n.card.setAttribute("opacity", f(c)); n.dim.setAttribute("opacity", f(c * .6)); n.card.setAttribute("transform", "translate(640,590) scale(" + f(1.22 * (.9 + .1 * c)) + ")");
    show("usa", us); show("step", !us && t >= at(5, 11) - .1); [0, 1, 2, 3].forEach((i) => { const on = us ? i === 0 && t >= at(6, 11) : i === (t >= at(5, 8) - .1 ? 1 : 0); show("lvl" + i, on); n["de" + i].setAttribute("opacity", us || on ? 1 : .38); n["us" + i].setAttribute("opacity", t >= at(6, 11) && i ? .38 : 1); });
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));
    ["J", "L", "S"].forEach((k) => { n["label" + k].innerHTML = labels.filter((l) => l.on === k && between(t, l.at, l.at + l.until)).map((l) => api.label(l, t - l.at, zoom[k], l.until)).join(""); });
  };
}
