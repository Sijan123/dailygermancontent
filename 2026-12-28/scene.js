/*
 * Zwei Rezepte.
 *
 * One word, two pieces of paper: the card shows where each of them leads. Jonas mixes them
 * up and still gets everything right, because he asked somebody.
 */

import { figure, puppet } from "../engine/cast.js";
import { track } from "../engine/timeline.js";
import * as room from "../engine/places/practice.js";
import * as home from "../engine/places/kitchen.js";

export const gaps = { 1: 2.2, 2: .5, 3: .4, 4: .5, 5: .6, 6: .9, 7: .5, 8: .4, 9: .8, 10: .6, 11: .5, 12: .4, 13: .5, 14: .7, 15: .6 };
export const tail = 6;
export const extras = [];
export const words = [
  ["das Rezept", "prescription, or recipe"], ["die Ärztin, der Arzt", "doctor (woman, man)"], ["die Apotheke", "pharmacy"], ["husten, der Hustensaft", "to cough, cough syrup"], ["die Erkältung", "cold"], ["der Zettel", "piece of paper, note"], ["die Anmeldung", "reception desk"],
  ["Ich soll viel trinken.", "I'm supposed to drink a lot."], ["seit fünf Tagen", "for five days (and still)"], ["Du Arme! Du Armer!", "Poor you! (to a woman, to a man)"]
];

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"', PEN = 'font-family="Segoe Print,Bradley Hand,Comic Sans MS,IBM Plex Sans,cursive" font-weight="600"';
const GREEN = "#2f7d5a", RED = "#b5462f";

/* ---- things ---- */

/* The two papers in the hand; 0,0 is where the fingers are, at the right edge. */
const RECIPE = '<g transform="translate(-82,-52)"><rect width="104" height="74" rx="4" fill="#fff3d3" stroke="#b98b4a" stroke-width="2"/><path d="M0,16H104" stroke="#d9705a" stroke-width="2"/><path d="M10,10H66M10,30H70M10,42H60M10,54H74" stroke="#5b4030" stroke-width="3.500" stroke-linecap="round" opacity=".8"/><circle cx="86" cy="58" r="9" fill="#e0a24a" opacity=".45"/></g>';
const HEN = '<path d="M-44,8C-52,-24 -30,-26 -20,-8C-6,-2 6,-8 14,-28C18,-44 40,-44 42,-28L54,-22L42,-17C44,14 28,34 0,34C-24,34 -40,26 -44,8Z" fill="#fff" stroke="#8a5a34" stroke-width="4" stroke-linejoin="round"/><path d="M18,-38q2,-12 9,-6q6,-10 9,0q8,-2 5,8" fill="#d6483a"/><circle cx="33" cy="-27" r="3.500" fill="#2b1a14"/><path d="M42,-26L56,-22L42,-17Z" fill="#eda53a"/><path d="M-22,6Q-8,24 10,8" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M-6,34V50M10,33V49M-12,50H2M4,49H18" stroke="#eda53a" stroke-width="5" stroke-linecap="round"/>';
const ONION = '<path d="M0,-34C4,-20 28,-14 28,8C28,26 14,32 0,32C-14,32 -28,26 -28,8C-28,-14 -4,-20 0,-34Z" fill="#d99a4a" stroke="#8a5423" stroke-width="3.500"/><path d="M-2,-18C-18,-6 -18,18 -6,30M4,-18C18,-6 18,18 8,30" fill="none" stroke="#a8692c" stroke-width="3"/><path d="M-6,33l-4,8M0,33v9M6,33l4,8" stroke="#8a5423" stroke-width="2.5"/>';
const CARROT = '<path d="M-15,-18Q0,-28 15,-18Q12,14 0,42Q-12,14 -15,-18Z" fill="#ee8434" stroke="#a9521a" stroke-width="3.500" stroke-linejoin="round"/><path d="M-11,-4h10M2,8h7M-6,18h7" stroke="#a9521a" stroke-width="3" stroke-linecap="round"/><path d="M0,-22Q-16,-34 -14,-48M0,-22V-52M0,-22Q16,-34 14,-48" stroke="#4d8f4a" stroke-width="6" fill="none" stroke-linecap="round"/>';
const POT = '<path d="M-52,-34H52V20Q52,34 38,34H-38Q-52,34 -52,20Z" fill="#c9574a" stroke="#7d2c25" stroke-width="4"/><path d="M-66,-18H-52M52,-18H66" stroke="#7d2c25" stroke-width="10" stroke-linecap="round"/><path d="M-58,-38H58" stroke="#7d2c25" stroke-width="9" stroke-linecap="round"/><path d="M-38,-22V14" stroke="#ff9d86" stroke-width="6" stroke-linecap="round"/><path d="M-20,-50q-9,-10 0,-20t0,-20M14,-50q-9,-10 0,-20t0,-20" fill="none" stroke="#8fa3a8" stroke-width="5" stroke-linecap="round"/>';
const SPOON = '<path d="M0,-6V52" stroke="#8d99a1" stroke-width="8" stroke-linecap="round"/><ellipse cy="-24" rx="17" ry="23" fill="#dfe6ea" stroke="#8d99a1" stroke-width="4"/><ellipse cy="-21" rx="11" ry="15" fill="#a5521f"/>';
const SCRAWL = "M0,0" + [[12, -16], [17, 3], [27, -9], [33, 4], [43, -20], [47, 5], [58, -7], [66, 2], [82, -8], [92, 4], [106, -18], [110, 3], [122, -6], [130, 5], [146, -4], [160, 0], [186, -2]].map(([x, y], i, l) => { const [a, b] = l[i - 1] || [0, 0]; return "C" + (a + 6) + "," + b + " " + (x - 7) + "," + (y + 1) + " " + x + "," + y; }).join("");
const scrawl = (x, y, s, w = 5) => '<path transform="translate(' + x + "," + y + ") scale(" + s + ',1)" d="' + SCRAWL + '" fill="none" stroke="#2b4a8a" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';

/* ---- laid over the picture ---- */

const item = (key, x, art, text) => '<g data-s="' + key + '"><g transform="translate(' + x + ',26)"><g transform="translate(0,-12) scale(1.05)">' + art + '</g><text y="84" font-size="30" text-anchor="middle" fill="#4a2f1f" ' + FONT + '>' + text + '</text></g></g>';
const BIGRECIPE = '<g data-s="bigrecipe"><g transform="rotate(-2)"><rect x="-330" y="-160" width="660" height="312" rx="16" fill="#1a1a14" opacity=".25" transform="translate(6,9)"/><rect x="-330" y="-160" width="660" height="312" rx="16" fill="#fff6df" stroke="#b98b4a" stroke-width="4"/><path d="M-330,-84H330" stroke="#d9705a" stroke-width="4"/><circle cx="280" cy="110" r="26" fill="#e0a24a" opacity=".3"/><circle cx="280" cy="110" r="17" fill="#fff6df" opacity=".6"/><text x="-300" y="-106" font-size="42" fill="#7a3322" ' + PEN + '>Hühnersuppe von Oma</text>' +
  item("hen", -212, HEN, "1 Huhn") + item("onions", 0, '<g transform="translate(-30,4) scale(.95)">' + ONION + '</g><g transform="translate(32,4) scale(.95)">' + ONION + '</g>', "2 Zwiebeln") + item("carrots", 212, [-40, 0, 40].map((x) => '<g transform="translate(' + x + ',4) scale(.95)">' + CARROT + '</g>').join(""), "3 Karotten") + '</g></g>';
const half = (key, x, tone, head, paper, where, goal) => '<g data-s="' + key + '"><g transform="translate(' + x + ',0)"><rect x="-196" y="-176" width="392" height="372" rx="22" fill="#fffdf8"/><path d="M-196,-118V-154Q-196,-176 -174,-176H174Q196,-176 196,-154V-118Z" fill="' + tone + '"/><text y="-136" font-size="30" text-anchor="middle" fill="#fff" ' + FONT + '>' + head + '</text>' + paper + '<path d="M-14,12H20M8,-4L26,12L8,28" fill="none" stroke="' + tone + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(112,18)">' + goal + '</g><text y="162" font-size="33" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + where + '</text></g></g>';
const PAPER1 = '<g transform="translate(-106,12) rotate(-4)"><rect x="-68" y="-92" width="136" height="184" rx="7" fill="#fff3d3" stroke="#b98b4a" stroke-width="3"/><path d="M-68,-60H68" stroke="#d9705a" stroke-width="3"/><path d="M-52,-74H34" stroke="#7a3322" stroke-width="6" stroke-linecap="round"/><g transform="translate(-34,-26) scale(.42)">' + HEN + '</g><g transform="translate(-34,22) scale(.52)">' + ONION + '</g><g transform="translate(-34,66) scale(.44)">' + CARROT + '</g><path d="M0,-26H48M0,22H40M0,66H50" stroke="#5b4030" stroke-width="5" stroke-linecap="round"/></g>';
const PAPER2 = '<g transform="translate(-106,12) rotate(3)"><rect x="-68" y="-92" width="136" height="184" rx="7" fill="#d5ecd6" stroke="#4d9068" stroke-width="3"/><path d="M-54,-74H20M-54,-58H-4" stroke="#4d9068" stroke-width="5" stroke-linecap="round"/><path d="M-68,-42H68M-68,40H68" stroke="#4d9068" stroke-width="2.5"/>' + scrawl(-54, -10, .62) + scrawl(-54, 20, .5) + scrawl(4, 76, .32, 4) + '<g transform="translate(44,-66) scale(.5)">' + room.PHARMACY + '</g></g>';
const COMPARE = '<g data-s="compare"><rect x="-150" y="-262" width="300" height="70" rx="16" fill="#1f2a3c" stroke="#fff" stroke-width="5"/><text y="-213" font-size="42" text-anchor="middle" fill="#fff" ' + FONT + '>das Rezept</text>' +
  half("cook", -208, RED, "aus dem Kochbuch", PAPER1, "für die Küche", POT) + half("cure", 208, GREEN, "von der Ärztin", PAPER2, "für die Apotheke", '<g transform="translate(-6,66) scale(1.15)">' + room.SYRUP + '</g>') + '</g>';
const SLIP = '<g data-s="slip"><g transform="rotate(3)"><rect x="-240" y="-150" width="480" height="300" rx="12" fill="#1a1a14" opacity=".25" transform="translate(6,9)"/><rect x="-240" y="-150" width="480" height="300" rx="12" fill="#d5ecd6" stroke="#4d9068" stroke-width="4"/><text x="-216" y="-108" font-size="25" fill="#2c6344" ' + FONT + '>Praxis Dr. Linde</text><text x="-216" y="-76" font-size="21" fill="#2c6344" ' + FONT + '>für: Lena</text><g transform="translate(190,-104)">' + room.PHARMACY + '</g><path d="M-240,-56H240M-240,84H240" stroke="#4d9068" stroke-width="3"/>' + scrawl(-210, -4, 2.1, 7) + scrawl(-210, 48, 1.7, 7) + scrawl(60, 126, .9, 5) + '</g><g data-s="ask" fill="#c4570c" ' + FONT + '><text x="-286" y="-96" font-size="110" transform="rotate(-12 -286 -96)">?</text><text x="258" y="150" font-size="130" transform="rotate(10 258 150)">?</text></g></g>';
const time = (key, x, art, text) => '<g data-s="' + key + '"><g transform="translate(' + x + ',0)"><g transform="translate(0,-56)">' + art + '</g><g transform="translate(0,34) scale(.95)">' + SPOON + '</g><text y="126" font-size="28" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>' + text + '</text></g></g>';
const rays = (n, a, b) => Array.from({ length: n }, (_, i) => '<path d="M0,' + -a + "V" + -b + '" transform="rotate(' + i * 360 / n + ')"/>').join("");
const SUN = '<g stroke="#f0a92e" stroke-width="5" stroke-linecap="round">' + rays(10, 25, 34) + '</g><circle r="18" fill="#ffd257"/>';
const DOSE = '<g data-s="dose"><rect x="-290" y="-176" width="580" height="330" rx="24" fill="#fffdf8" stroke="' + GREEN + '" stroke-width="5"/><text y="-122" font-size="35" text-anchor="middle" fill="' + GREEN + '" ' + FONT + '>dreimal am Tag</text>' +
  time("dose1", -180, '<clipPath id="dRise"><rect x="-50" y="-50" width="100" height="56"/></clipPath><g clip-path="url(#dRise)">' + SUN + '</g><path d="M-44,8H44" stroke="#f0a92e" stroke-width="5" stroke-linecap="round"/>', "morgens") + time("dose2", 0, SUN, "mittags") + time("dose3", 180, '<path d="M8,-26A28,28 0 1 0 26,12A22,22 0 0 1 8,-26Z" fill="#5a6fb0"/>', "abends") + '</g>';

/* The last picture: soup at home. */
const bowl = (key, tone) => '<g data-s="' + key + '"><ellipse cx="4" cy="4" rx="74" ry="9" fill="url(#ktShadow)"/><path d="M-70,-34Q-62,4 -24,4H24Q62,4 70,-34Z" fill="' + tone + '"/><ellipse cy="-34" rx="70" ry="14" fill="#fffaf0"/><ellipse cy="-33" rx="60" ry="10.500" fill="#edb84a"/><g fill="#ee8434"><ellipse cx="-28" cy="-34" rx="9" ry="4"/><ellipse cx="22" cy="-31" rx="9" ry="4"/><ellipse cx="2" cy="-37" rx="7" ry="3"/></g><path d="M-10,-30l7,-3M36,-36l7,2M-44,-31l6,-2" stroke="#4d8f4a" stroke-width="4" stroke-linecap="round"/><path d="M-54,-18Q-44,-4 -24,-3" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>';
const steam = (key) => '<g data-s="' + key + '" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M-26,0q-10,-13 0,-26t0,-26M2,-6q-10,-13 0,-26t0,-26M28,0q-10,-13 0,-26t0,-26"/></g>';
const EATER = '<path d="M0,0L-90,-40" stroke="#8d99a1" stroke-width="7" stroke-linecap="round"/><g transform="translate(-102,-46) rotate(22)"><ellipse rx="19" ry="8" fill="#dfe6ea" stroke="#8d99a1" stroke-width="3"/><ellipse cy="-2" rx="13" ry="4" fill="#edb84a"/></g>';

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + home.PAINT + '</defs><g data-s="world"><g data-s="docBack">' + room.ROOM + '</g><g data-s="homeBack">' + home.ROOM + '<rect x="86" y="126" width="250" height="224" fill="#17224a" opacity=".78"/><path d="M211,130V346" stroke="#8d8a80" stroke-width="11"/></g>' + him.back + her.back + '<g data-s="docFront">' + room.DESK + '</g><g data-s="homeFront">' + home.WORKTOP + '</g>' +
      '<g data-s="soup">' + bowl("bowl1", "#4f8fa8") + bowl("bowl2", "#4f8fa8") + bowl("bowl3", "#c9574a") + steam("steam1") + steam("steam2") + steam("steam3") + '</g><g data-s="stand">' + room.SYRUP + '</g><g data-s="hisCard">' + RECIPE + '</g><g data-s="hisBottle">' + room.SYRUP + '</g>' + him.armF + '<g data-s="herCard"><g transform="scale(-1,1)">' + RECIPE + '</g></g><g data-s="spoonHim">' + EATER + '</g>' + her.armF + '<g data-s="spoonHer">' + EATER + '</g>' + him.armN + her.armN +
      '<g data-s="docGlow">' + room.GLOW + '</g><g data-s="homeGlow">' + home.GLOW + '</g><g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#14202a"/>' + BIGRECIPE + COMPARE + SLIP + DOSE + '<rect data-s="cut" width="1280" height="720" fill="#14202a"/>';
}

export const sounds = (T) => {
  const at = T.at, end = T.end, home = end(15) + .8;
  return { beds: [["office", 0, home, .16], ["hum", home, T.duration, .12]],
    cues: [["door", .1, .28], ["phone", 1.1, .12], ["paper", at(5, 8), .35], ["paper", at(6) - .4, .35], ["dot", at(6, 5), .35], ["dot", at(6, 7), .35], ["dot", at(6, 10), .35], ["dot", at(8, 1), .35], ["dot", at(8, 9), .35], ["pencil", at(11, 12), .25],
      ["paper", at(13, 13) - .4, .25], ["clink", at(13, 18), .4], ["dot", at(15, 3), .35], ["dot", at(15, 3) + .35, .35], ["dot", at(15, 3) + .7, .35], ["clink", home + 1.2, .3], ["clink", home + 3.1, .25], ["dot", home + 2.4, .2]] };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [70, 256], RESTF = [130, 236], TALK = [56, 112], TALKF = [208, 96];
  const fetch = at(5, 3), give = end(5) + .25, take = give + .35, pull = at(13, 13) - .6, put = at(13, 18), eve = end(15) + .8;

  const him = {
    x: track(400, []), y: track(225, []), sit: track(0, []),
    lean: track(2, [[at(1), 5, .3], [at(1, 5), 2, .4], [at(2, 9), -3, .3], [at(3), -4, .15], [at(3, 3), 5, .3], [at(3, 6), 2, .3], [at(4), 0, .4], [at(5), -4, .15], [fetch, 3, .3], [at(5, 8), 7, .3], [give + .6, 1, .4], [at(6, 5), 3, .4], [at(7), -4, .2], [at(7, 2), 3, .3], [at(7, 9), 5, .3], [at(8), -3, .3], [at(8, 6), 1, .4], [at(9), -6, .2], [at(9, 2), 5, .3], [at(10), 0, .3], [at(11), 4, .3], [at(11, 10), -4, .3], [at(12), 0, .3], [at(13), 4, .3], [at(13, 4), 0, .3], [pull, 2, .3], [put - .4, 7, .35], [end(13), 1, .4], [at(14, 6), -4, .3], [at(15), -5, .15], [at(15, 2), 4, .3], [at(15, 9), 6, .3], [eve, 2, 0]]),
    tilt: track(4, [[at(1), -5, .3], [at(1, 5), 6, .3], [at(2), 4, .3], [at(2, 9), -6, .3], [at(3), -8, .15], [at(3, 3), 10, .3], [at(3, 6), -4, .3], [at(4), 5, .3], [at(4, 7), 8, .3], [at(5), -7, .15], [at(5, 2), 4, .3], [at(5, 8), 8, .3], [at(6), 3, .3], [at(6, 7), -4, .3], [at(7), -8, .15], [at(7, 2), 5, .3], [at(7, 9), -5, .3], [at(8), 7, .3], [at(8, 9), -7, .3], [at(9), -9, .2], [at(9, 2), 7, .3], [at(9, 6), -3, .3], [at(10, 2), 7, .3], [at(11), -4, .3], [at(11, 5), 6, .3], [at(11, 10), -8, .3], [at(12), 4, .3], [at(13), -5, .3], [at(13, 4), 7, .3], [at(13, 13), -5, .3], [put, 6, .3], [at(14), 4, .3], [at(14, 6), -7, .3], [at(15), -9, .15], [at(15, 2), 6, .3], [at(15, 9), -6, .3], [at(15, 13), 6, .3], [eve, 6, 0], [eve + 2.4, -5, .4]]),
    turn: track(.75, []), lookX: track(.8, []),
    lookY: track(0, [[at(4, 13), .6, .3], [at(5), 0, .2], [fetch, .8, .25], [at(5, 7), .1, .3], [give - .1, .6, .3], [at(6, 4), 0, .3], [at(8, 9), .1, .3], [at(9, 4), 0, .3], [at(11, 10), -.4, .3], [at(12), 0, .3], [pull, .9, .25], [pull + .5, .2, .3], [put - .1, .9, .25], [end(13), 0, .3], [at(15, 2), .7, .3], [at(15, 7), 0, .3], [eve, .7, 0], [eve + 2.2, 0, .3]]),
    brow: track(.8, [[at(1, 5), 1.3, .3], [at(2, 9), 1.7, .2], [at(3, 3), 1, .3], [at(4), .8, .4], [at(5), 1.8, .12], [at(5, 2), 1.2, .3], [at(6), 1, .3], [at(7), 1.7, .15], [at(7, 9), 1.2, .3], [at(8), .4, .3], [at(8, 9), 1.8, .3], [at(9), 2, .15], [at(9, 4), 1.4, .3], [at(10), .6, .4], [at(11), 1, .3], [at(11, 10), 1.6, .3], [at(12), 1.3, .3], [at(13), .9, .3], [at(13, 13), 1.6, .3], [at(14), 1.2, .3], [at(14, 6), 1.9, .2], [at(15), 1.9, .1], [at(15, 2), 1, .3], [at(15, 9), 1.4, .3], [eve, .9, 0]]),
    frown: track(-.3, [[at(2, 9), -.8, .3], [at(4), -.3, .4], [at(5), 0, .3], [at(8), -.3, .3], [at(9), 0, .2], [at(10), -.5, .3], [at(11, 10), -.7, .3], [at(12), -.9, .3], [at(13, 13), -.2, .3], [at(14), 0, .3]]),
    smile: track(.6, [[at(1, 5), .2, .3], [at(2, 9), -.4, .3], [at(3, 6), 0, .3], [at(4), .2, .4], [at(5), .8, .15], [at(5, 8), 1.2, .3], [at(6, 5), 1, .4], [at(7), 1.3, .2], [at(8), .3, .3], [at(8, 9), -.1, .3], [at(9), .2, .2], [at(9, 5), .7, .3], [at(10), .1, .3], [at(11), .3, .3], [at(11, 10), -.4, .3], [at(12), -.3, .3], [at(13, 4), .2, .3], [at(13, 13), .6, .3], [at(14), .5, .2], [at(14, 6), 1.2, .3], [eve, 1.2, 0]]),
    eyes: track(1, [[at(2, 9), 1.15, .2], [at(3, 3), .95, .3], [at(5), 1.25, .12], [at(5, 2), 1, .3], [at(7), .9, .3], [at(8, 9), 1.2, .2], [at(9), 1.35, .1], [at(9, 4), 1, .3], [at(12), 1.1, .2], [at(13), 1, .3], [at(14, 6), 1.25, .2], [at(15, 2), .95, .3], [eve, .85, 0]]),
    handN: track(REST, [[at(1), TALK, .3], [at(1, 5), [62, 132], .3], [end(1) + .1, REST, .5], [at(3), [58, 126], .2], [end(3), REST, .5], [at(5), [52, 116], .2], [fetch - .1, REST, .4], [at(7), [52, 104], .25], [at(7, 2), [60, 130], .3], [at(7, 9), [50, 112], .3], [end(7), REST, .5], [at(9), [48, 92], .2], [at(9, 4), [60, 128], .3], [end(9), REST, .5], [at(11, 7), [48, 118], .3], [end(11), REST, .5], [at(13), [58, 126], .3], [at(13, 9), REST, .5], [at(15, 9), [58, 118], .3], [end(15), REST, .3], [eve, REST, 0]]),
    handF: track(RESTF, [[at(1), TALKF, .3], [at(1, 5), [196, 118], .3], [end(1) + .1, RESTF, .5], [at(3), [200, 92], .2], [at(3, 6), [212, 116], .3], [end(3), RESTF, .5], [fetch, [150, 238], .3], [at(5, 7) - .1, [196, 118], .4], [give - .3, [236, 126], .45], [take + .1, [214, 150], .35], [end(6), RESTF, .5], [at(7), [204, 84], .25], [at(7, 2), [214, 112], .3], [at(7, 9), [206, 78], .3], [end(7), RESTF, .5], [at(9), [198, 70], .2], [at(9, 4), [212, 104], .3], [end(9), RESTF, .5], [at(11, 3), [214, 70], .3], [at(11, 7), [204, 108], .3], [at(11, 11), [212, 62], .3], [end(11), RESTF, .5],
      [at(13), [226, 74], .3], [at(13, 6), [204, 104], .3], [pull, [146, 240], .35], [pull + .45, [196, 96], .45], [put - .25, [224, 188], .3], [put + .15, RESTF, .4], [end(13), RESTF, .5], [at(15), [200, 88], .15], [at(15, 2), [226, 178], .35], [at(15, 6), [206, 100], .3], [at(15, 13), [218, 80], .3], [end(15), RESTF, .3], [eve, [188, 180], 0], [eve + .9, [172, 34], .6], [eve + 1.8, [188, 180], .6], [eve + 3.2, [172, 34], .6], [eve + 4.2, [188, 180], .6]])
  };

  const cough = at(2, 10) + 0;
  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1, 5), 2, .4], [at(2), 3, .3], [at(2, 5), 6, .2], [end(2) + .02, 9, .14], [end(2) + .24, 3, .2], [at(3, 3), 0, .4], [at(4), 3, .3], [at(4, 7), 0, .3], [at(4, 13), 6, .4], [at(5), 1, .3], [give, 5, .4], [at(6), 2, .3], [at(6, 5), 6, .3], [at(7), 0, .3], [at(8), -5, .15], [at(8, 1), 5, .25], [at(8, 9), 2, .3], [end(8), 0, .4], [at(9, 4), 3, .3], [at(10), 6, .3], [at(11), 2, .3], [at(12), -6, .15], [at(12, 2), 6, .3], [at(13), 1, .3], [at(14), 7, .2], [at(14, 6), 2, .3], [at(15), 0, .3], [eve, 3, 0]]),
    tilt: track(4, [[at(1, 5), -4, .3], [at(2), 7, .3], [at(2, 5), -5, .3], [end(2) + .02, 14, .14], [end(2) + .3, 4, .25], [at(3, 3), 8, .3], [at(4), -4, .3], [at(4, 4), 4, .3], [at(4, 7), -6, .3], [at(4, 13), 9, .3], [at(5), 0, .2], [give, 6, .3], [at(6), -4, .2], [at(6, 1), 11, .3], [at(6, 5), 8, .3], [at(6, 10), 12, .3], [end(6), 2, .3], [at(7, 3), 6, .4], [at(8), -8, .15], [at(8, 1), 6, .25], [at(8, 5), -5, .3], [at(8, 9), 5, .3], [at(8, 15), -5, .3], [at(9), 2, .3], [at(10), 9, .3], [at(10, 2), 3, .3], [at(11, 7), -5, .3], [at(12), -10, .15], [at(12, 2), 6, .3], [at(13, 4), -3, .3], [at(13, 13), 6, .3], [put, 11, .3], [at(14), 8, .2], [at(14, 1), 11, .2], [at(14, 6), -7, .3], [at(14, 9), 5, .3], [at(15), 4, .3], [at(15, 9), -5, .3], [eve, 7, 0], [eve + 2.2, -5, .4]]),
    turn: track(.75, []), lookX: track(.8, []),
    lookY: track(0, [[end(2), .5, .12], [end(2) + .5, 0, .3], [at(4, 13), 1, .3], [at(5, 1), 0, .3], [give, .6, .3], [at(6), 0, .2], [at(6, 1), .9, .2], [end(6), 0, .3], [at(8, 6), 0, .3], [at(13, 14), .4, .3], [put - .1, 1, .25], [at(14), .9, .2], [at(14, 6), 0, .3], [at(15, 2), .7, .3], [at(15, 7), 0, .3], [eve, .8, 0], [eve + 2.2, 0, .3]]),
    brow: track(.4, [[at(2), .5, .3], [at(2, 5), 1, .3], [at(3, 3), 1.1, .3], [at(4, 7), 1, .3], [at(4, 13), 1.4, .3], [at(5, 2), 1.6, .3], [at(6), 1.2, .2], [at(6, 1), .4, .3], [at(6, 5), 1.7, .2], [at(7), .9, .4], [at(8), 1.5, .15], [at(8, 5), 1, .3], [at(8, 13), 1.5, .3], [at(9), .7, .3], [at(9, 4), 1.4, .3], [at(10), .4, .3], [at(10, 2), 1.7, .3], [at(11, 7), 1.4, .3], [at(12), 1.9, .15], [at(13), 1.2, .3], [put, 1.7, .3], [at(14), 1.9, .12], [at(14, 6), 1.1, .3], [at(15), 1, .3], [at(15, 9), 1.6, .3], [eve, .9, 0]]),
    frown: track(-.4, [[at(2, 5), -.8, .3], [at(4), -.3, .3], [at(6, 1), .5, .3], [at(6, 5), -.2, .2], [at(8), .4, .2], [at(8, 6), 0, .3], [at(9, 4), .3, .3], [at(10), .6, .3], [at(11, 7), .1, .3], [at(12), -1, .15], [at(13), -.6, .3], [put, 0, .2]]),
    smile: track(.1, [[at(1), .4, .3], [at(2), .1, .3], [at(2, 5), -.5, .3], [end(2) + .4, -.2, .3], [at(3, 3), .4, .4], [at(4, 8), .3, .3], [at(5, 4), .7, .3], [at(6), 1, .2], [at(6, 1), .1, .3], [at(7), .4, .4], [at(7, 9), .8, .3], [at(8), .2, .2], [end(8), .7, .4], [at(9, 4), 0, .3], [at(10), -.2, .3], [at(11, 7), -.3, .3], [at(12), -.6, .15], [at(13, 13), 0, .3], [at(14), .6, .15], [at(14, 6), 1.3, .3], [at(15, 9), 1.2, .3], [eve, 1.2, 0]]),
    eyes: track(.85, [[end(2), .2, .1], [end(2) + .35, .85, .2], [at(5, 2), 1.1, .2], [at(6, 5), 1.2, .15], [at(7), .95, .3], [at(8), 1.1, .2], [at(9), .95, .3], [at(10, 2), 1.1, .2], [at(12), 1.35, .1], [at(13), 1, .3], [at(14), 1.35, .1], [at(14, 6), 1, .3], [eve, .85, 0]]),
    handN: track(REST, [[at(2), [54, 118], .3], [end(2) - .05, [64, 24], .25], [end(2) + .6, REST, .5], [at(4), [58, 124], .3], [at(4, 7), [50, 112], .3], [at(4, 13), REST, .4], [at(6, 5), [104, 164], .35], [end(6) + .1, REST, .5], [at(8), [52, 100], .15], [at(8, 5), [62, 128], .3], [at(8, 9), [50, 108], .3], [end(8), REST, .5], [at(10), [56, 122], .3], [end(10), REST, .4], [at(12), [46, 84], .15], [at(12, 2), [58, 126], .3], [end(12), REST, .5], [at(14), [48, 88], .15], [at(14, 6), [58, 118], .3], [end(14), REST, .5], [eve, REST, 0]]),
    handF: track(RESTF, [[at(2), [200, 96], .3], [at(2, 9), RESTF, .4], [at(4), [206, 92], .3], [at(4, 4), [196, 114], .3], [at(4, 7), [208, 84], .3], [at(4, 13), [186, 206], .4], [at(5, 1), RESTF, .5], [give - .1, [236, 126], .4], [take + .15, [206, 104], .45], [at(7), [198, 130], .5], [at(8), [204, 88], .2], [at(8, 5), [194, 116], .3], [at(8, 9), [212, 78], .3], [end(8), [196, 150], .5], [at(10), [206, 96], .3], [end(10), [190, 170], .4], [at(12), [196, 92], .15], [end(12), [190, 180], .5], [at(13, 9), RESTF, .5], [at(14), [214, 168], .25], [at(14, 6), [204, 92], .3], [end(14), RESTF, .5], [eve, [188, 180], 0], [eve + .5, [170, 32], .6], [eve + 1.4, [188, 180], .6], [eve + 2.7, [170, 32], .6], [eve + 3.7, [188, 180], .6]])
  };

  const camera = track([640, 330, 1.02], [
    [.2, [620, 320, 1.12], 1.7], [at(1) - .15, [440, 265, 1.45], .8], [at(2) - .12, [850, 260, 1.45], 0], [at(2, 5), [850, 255, 1.62], 1], [at(3) - .12, [440, 260, 1.5], 0], [at(4) - .12, [850, 260, 1.5], 0], [at(4, 12), [800, 330, 1.5], .8], [at(5) - .12, [430, 255, 1.6], 0], [at(5, 5), [540, 290, 1.32], .8], [give - .1, [650, 290, 1.35], .5],
    [at(6) - .12, [840, 265, 1.5], .01], [at(7) - .12, [430, 260, 1.55], 0], [at(7, 9), [450, 255, 1.65], .8], [at(8) - .12, [850, 260, 1.55], 0], [at(9) - .12, [430, 245, 1.65], 0], [at(9, 5), [440, 260, 1.5], .8], [at(10) - .12, [860, 245, 1.7], 0], [at(11) - .12, [440, 260, 1.45], 0], [at(12) - .12, [860, 245, 1.7], 0],
    [at(13) - .1, [1040, 270, 1.75], 0], [at(13, 4) - .1, [440, 265, 1.45], 0], [at(13, 13) - .4, [560, 310, 1.35], .9], [put - .4, [600, 322, 1.35], .6], [at(14) - .12, [800, 290, 1.42], 0], [at(14, 6), [850, 255, 1.6], .7], [at(15) - .12, [440, 260, 1.5], 0], [at(15, 9), [560, 295, 1.25], 1],
    [eve, [645, 330, 1.35], 0], [eve + .5, [640, 330, 1.05], 3.8]
  ]);

  const pulse = (from, to, over = .3) => track(0, [[from, 1, over], [to, 0, .25]]), from = (t, over = .28) => track(0, [[t, 1, over]]);
  const big = pulse(at(6, 4) - .05, end(6) + .4), hen = from(at(6, 5)), onions = from(at(6, 7)), carrots = from(at(6, 10));
  const compare = pulse(at(8, 3) - .15, end(8) + .5), cook = from(at(8, 3)), cure = from(at(8, 8));
  const slip = pulse(at(11, 11) - .1, end(11) + .3), ask = from(at(11, 14)), dose = pulse(at(15, 3) - .1, at(15, 9) - .1), doses = [0, .35, .7].map((d) => from(at(15, 3) + d));
  const cut = track(0, [[eve - .3, 1, .28], [eve + .02, 0, .5]]);
  const labels = [
    { at: at(4, 16) - .1, text: "leer", x: 770, y: 494, up: true, until: 1.1 },
    { at: at(13, 2) - .1, text: "die Apotheke", x: 1135, y: 330, up: false, until: 1.3 },
    { at: put + .5, text: "der Hustensaft", x: 624, y: 384, up: true, until: 1.6 },
    { at: eve + 1.2, text: "zwei Teller Suppe", x: 834, y: 440, up: true, until: 2.4 }
  ];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), alive = room.alive(n, api.calm), cooking = home.alive(n, api.calm);
  const see = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const between = (t, a, b) => t >= a && t < b;
  const appear = (key, v) => { see(key, v > .01); n[key].setAttribute("opacity", f(v)); };

  return function render(t) {
    const evening = t >= eve;
    ["doc", "home"].forEach((k, i) => ["Back", "Front", "Glow"].forEach((s) => see(k + s, evening === !!i)));
    if (evening) cooking(t, {}); else alive(t, { cross: between(t, at(13), end(13)) ? 1 : .45 });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    const his = between(t, fetch + .35, take), hers = between(t, take, at(13, 9) + .3), carries = between(t, pull + .3, put);
    a.gripF = his || carries || evening ? "hold" : between(t, at(11, 3), at(11, 6)) || between(t, at(13), at(13, 5)) || between(t, at(15, 13), end(15)) ? "point" : "open"; a.gripN = "open";
    b.gripF = hers || evening ? "hold" : between(t, at(14), at(14, 5)) ? "point" : "open"; b.gripN = between(t, at(6, 5) + .15, end(6)) ? "point" : "open";
    const ha = poseHim(a), hb = poseHer(b);

    see("hisCard", his); move("hisCard", ha.F[0] + 20, ha.F[1] - 8, " rotate(-6)"); see("herCard", hers); move("herCard", hb.F[0] - 20, hb.F[1] - 8, " rotate(6)");
    see("hisBottle", carries); move("hisBottle", ha.F[0] + 24, ha.F[1] + 88);
    see("stand", t >= put); move("stand", evening ? 640 : 624, 512);
    see("soup", evening); see("spoonHer", evening); see("spoonHim", evening);
    if (evening) {
      move("bowl1", 756, 520); move("bowl2", 912, 516, " scale(.96)"); move("bowl3", 530, 518);
      [[756, 1], [912, 2], [530, 3]].forEach(([sx, i]) => { const s = (t * .45 + i * .3) % 1; move("steam" + i, sx, 474 - s * 16); n["steam" + i].setAttribute("opacity", f(.55 * Math.sin(s * Math.PI))); });
      const lift = (h) => 9 - 88 * Math.max(0, Math.min(1, (h[1] - 60) / 110));      // from the plate to the mouth
      move("spoonHer", hb.F[0], hb.F[1] - 4, " scale(-1,1) rotate(" + f(lift(b.handF)) + ")"); move("spoonHim", ha.F[0], ha.F[1] - 4, " rotate(" + f(lift(a.handF)) + ")");
    }

    /* laid over the picture */
    const over = (key, v, px, py, size) => { appear(key, v); move(key, px, py, " scale(" + f(size * (.86 + .14 * v)) + ")"); };
    const g = big(t), c = compare(t), s = slip(t), d = dose(t), dark = Math.max(g * .8, c, s * .8, d * .8);
    see("dim", dark > .01); n.dim.setAttribute("opacity", f(dark * .62));
    over("bigrecipe", g, 640, 350, 1.35); over("compare", c, 640, 376, 1.32); over("slip", s, 640, 350, 1.35); over("dose", d, 640, 370, 1.3);
    appear("hen", hen(t)); appear("onions", onions(t)); appear("carrots", carrots(t)); appear("cook", cook(t)); appear("cure", cure(t)); appear("ask", ask(t)); doses.forEach((q, i) => appear("dose" + (i + 1), q(t)));
    appear("cut", cut(t));
    n.label.innerHTML = labels.filter((l) => between(t, l.at, l.at + l.until)).map((l) => api.label(l, t - l.at, z, l.until)).join("");
  };
}
