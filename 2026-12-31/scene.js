/*
 * Ein guter Rutsch.
 *
 * Jonas has slipped on the ice and lost his pasta salad; the one he likes best on the table is his own.
 * The same picture of the fall is shown twice: the second time it goes on to where the bowl went. And
 * that is what people wish each other tonight: a good "Rutsch".
 */

import { figure, puppet, dress } from "../engine/cast.js";
import { toon, toonPuppet } from "../engine/toons.js";
import { track, lerp } from "../engine/timeline.js";
import * as room from "../engine/places/party.js";

export const gaps = { 1: 1.4, 2: .9, 3: .5, 4: .4, 5: .5, 6: .8, 7: .5, 8: 1.9, 9: 1.1, 10: 4.6, 11: .5, 12: .6, 13: 1.5, 14: 1.1, 15: 2.2 };
export const tail = 8;
export const extras = [];
export const words = [
  ["Silvester", "New Year's Eve"], ["der Nudelsalat", "pasta salad"], ["die Schüssel, der Deckel", "bowl, lid"], ["ausrutschen (ich bin ausgerutscht)", "to slip (I slipped)"], ["mitbringen (ich habe mitgebracht)", "to bring along (I brought)"], ["bleiben (er ist geblieben)", "to stay (it stayed)"], ["zum Beispiel", "for example"],
  ["Was ist denn passiert?", "What happened?"], ["Guten Rutsch!", "Happy New Year! (said until midnight; really: have a good slide)"], ["Frohes neues Jahr!", "Happy New Year! (from midnight on)"]
];

/* ---- things ---- */

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const PAINT = '<linearGradient id="grShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity=".3"/><stop offset=".62" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><linearGradient id="grIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcecfb"/><stop offset="1" stop-color="#8fb4dc"/></linearGradient><linearGradient id="grNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a40"/><stop offset="1" stop-color="#46558f"/></linearGradient><linearGradient id="grSekt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset="1" stop-color="#e6b84a"/></linearGradient><clipPath id="grPanel"><rect x="-500" y="-215" width="1000" height="430" rx="22"/></clipPath>';
/* Pasta salad heaped over a rim at y -70. */
const pasta = (seed) => {
  const r = random(seed); let o = '<ellipse cy="-74" rx="64" ry="20" fill="#e2b95c"/>';
  for (let i = 0; i < 30; i++) { const q = Math.sqrt(r()), a = r() * Math.PI * 2, x = Math.cos(a) * 56 * q, y = -76 + Math.sin(a) * 12 * q - (1 - q) * 15, k = (r() * 150 - 75).toFixed(0); o += '<g transform="translate(' + x.toFixed(1) + "," + y.toFixed(1) + ") rotate(" + k + ')"><rect x="-12" y="-5" width="24" height="10" rx="5" fill="' + ["#f9e3a0", "#f3d280", "#fff0c0"][i % 3] + '" stroke="#b98a35" stroke-width="1.400"/><path d="M-6,-5L-2,5M1,-5L5,5" stroke="#b98a35" stroke-width="1.500"/></g>'; if (i % 3 === 1) { const u = (r() - .5) * 96, v = -80 - r() * 14 * (1 - Math.abs(u) / 60); o += i % 2 ? '<circle cx="' + u.toFixed(1) + '" cy="' + v.toFixed(1) + '" r="5" fill="#5fa84a" stroke="#3a7030" stroke-width="1.200"/>' : '<path d="M' + (u - 8).toFixed(1) + "," + v.toFixed(1) + 'a8,8 0 0 1 16,0Z" fill="#dc4a3a" stroke="#8f2a22" stroke-width="1.200"/>'; } }
  return o;
};
const SHELL = "M-70,-72Q-66,-6 -32,0H32Q66,-6 70,-72Q0,-52 -70,-72Z";
const bowl = (fill, deco, seed) => '<ellipse cy="3" rx="62" ry="8" fill="url(#ptShade)"/><ellipse cy="-72" rx="70" ry="14" fill="' + fill + '"/><ellipse cy="-72" rx="70" ry="14" fill="#000" opacity=".25"/>' + pasta(seed) + '<path d="' + SHELL + '" fill="' + fill + '"/>' + deco + '<path d="' + SHELL + '" fill="url(#grShine)"/><path d="M-70,-72Q0,-52 70,-72" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>';
const BLUE = "#2f6fb8", RIM = '<path d="M-66,-50Q0,-30 66,-50" fill="none" stroke="#fff" stroke-width="5"/>';
const DECO = { dots: [[-44, -44], [-20, -30], [8, -34], [36, -44], [-26, -10], [16, -12], [50, -56], [-56, -58]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5.500" fill="#d9566e"/>').join(""), zig: '<path d="M-62,-42l12,12l12,-9l12,11l13,-9l13,10l13,-11l12,8l12,-13" fill="none" stroke="#f7d468" stroke-width="5" stroke-linejoin="round"/>', leaf: '<path d="M-40,-34q12,-14 24,0q-12,14 -24,0ZM-8,-28q12,-14 24,0q-12,14 -24,0ZM22,-36q12,-14 24,0q-12,14 -24,0Z" fill="#dff0c8"/>', wood: '<path d="M-62,-48Q0,-26 62,-48M-54,-28Q0,-8 54,-28" fill="none" stroke="#6b3f1c" stroke-width="3" opacity=".5"/>' };
const LID = '<path d="M-73,-4Q0,18 73,-4V-14H-73Z" fill="#1f528f"/><ellipse cy="-14" rx="73" ry="14" fill="#4f8fd6"/><ellipse cy="-16" rx="56" ry="9" fill="none" stroke="#a9ccf2" stroke-width="3"/><path d="M-14,-18Q-14,-32 0,-32T14,-18Z" fill="#1f528f" stroke="#163c6b" stroke-width="2"/>';
const TAG = '<g data-s="tag"><rect x="-32" y="-47" width="82" height="34" rx="5" fill="#fffdf6" stroke="#c4553f" stroke-width="3.500"/><text x="9" y="-22" font-size="23" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>JONAS</text></g>';
/* The six on the table, from the left; the fourth is the blue one. */
const X = [50, 196, 340, 600, 962, 1106];
const SIX = [bowl("#f6f1e4", DECO.dots, 5), bowl("#c23b3f", DECO.zig, 17), bowl("#e8b23a", "", 23), "", bowl("#4f8f5a", DECO.leaf, 41), bowl("#a86a34", DECO.wood, 59)];
/* A fork, held at 0,0 and pointing right. */
const FORK = '<path d="M-26,0H34" stroke="#7a828b" stroke-width="6.500" stroke-linecap="round"/><path d="M-26,-1H34" stroke="#eef1f4" stroke-width="2.500" stroke-linecap="round"/><path d="M32,-8Q32,0 40,0T72,-7M36,2H72M32,8Q32,2 40,1T72,8" fill="none" stroke="#a5adb6" stroke-width="3.600" stroke-linecap="round"/><g data-s="bite"><rect x="54" y="-9" width="24" height="10" rx="5" fill="#f9e3a0" stroke="#b98a35" stroke-width="1.400" transform="rotate(14 66 -4)"/><circle cx="64" cy="6" r="5" fill="#5fa84a" stroke="#3a7030" stroke-width="1.200"/></g>';
/* A glass of sparkling wine; the fingers hold its stem at 0,0. */
const GLASS = '<path d="M0,-16V40" stroke="#dfeaf0" stroke-width="5"/><ellipse cy="42" rx="21" ry="5" fill="#dfeaf0" opacity=".9"/><path d="M-15,-104Q-19,-40 0,-14Q19,-40 15,-104Z" fill="#eaf4f8" opacity=".35"/><path d="M-15.500,-84Q-17,-36 0,-16Q17,-36 15.500,-84Z" fill="url(#grSekt)"/><path d="M-15,-104Q-19,-40 0,-14Q19,-40 15,-104" fill="none" stroke="#fff" stroke-width="2.500" opacity=".85"/><g fill="#fff"><circle cx="-4" cy="-40" r="2"/><circle cx="5" cy="-54" r="2.400"/><circle cx="-6" cy="-68" r="2"/><circle cx="2" cy="-78" r="1.800"/></g>';
const BOTTLE = '<ellipse cy="3" rx="28" ry="6" fill="url(#ptShade)"/><path d="M-22,0V-74Q-22,-96 -9,-112V-140H9V-112Q22,-96 22,-74V0Z" fill="#2c5540"/><path d="M-10,-142H10V-104Q0,-96 -10,-104Z" fill="url(#ptGold)"/><path d="M-22,-64H22V-24H-22Z" fill="#fbf3dc"/><path d="M-12,-50H12M-8,-38H8" stroke="#b98a35" stroke-width="3"/><path d="M12,-90Q15,-80 15,-70" stroke="#fff" stroke-width="4" opacity=".4" fill="none" stroke-linecap="round"/>';

/* ---- what they wear ---- */

const HAT = (a, b) => '<g transform="translate(6,-94) rotate(9)"><path d="M-40,8L0,-92L40,8Q0,22 -40,8Z" fill="' + a + '" stroke="#1d1420" stroke-width="2.500" stroke-linejoin="round"/><path d="M-30,-16L28,-20M-20,-42L18,-46" stroke="' + b + '" stroke-width="9"/><circle cy="-94" r="12" fill="' + b + '"/><path d="M-9,-103L9,-85M9,-103L-9,-85" stroke="#fff" stroke-width="3"/></g>';
const NECKLACE = '<path d="M-26,8C-14,54 28,56 38,8" fill="none" stroke="#e2b04a" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M8,40l8,11l-8,13l-8,-13Z" fill="#fff0b8" stroke="#b98a35" stroke-width="2"/>';
const blob = (x, y, s) => '<path transform="translate(' + x + "," + y + ") scale(" + s + ')" d="M-30,8C-40,-6 -24,-16 -14,-10C-8,-22 12,-20 14,-8C28,-14 38,2 26,10C10,16 -16,16 -30,8Z" fill="#fff" stroke="#c4d6ec" stroke-width="2"/>';
const SNOWY = '<g data-s="snowBody">' + blob(-66, 34, 1) + blob(66, 32, .9) + blob(-50, 128, .7) + blob(66, 126, .62) + blob(-72, 196, .8) + blob(68, 214, .7) + '</g>', SNOWHAIR = '<g data-s="snowHead">' + blob(-20, -100, .95) + blob(26, -104, .8) + blob(-46, -66, .5) + '</g>';

/* ---- laid over the picture ---- */

const plain = { hip: -76, blush: "#c0543c" };
const MINI = { ...plain, size: .62, skin: "#b98359", hair: "#1d1715", style: "short", coat: "#426485", dark: "#263f58", lit: "#7f9fbd", trim: "#395875", trousers: "#343a45", boots: "#2a2622", hand: "#b98359", scarf: "#e2ddd0", hat: "#444", hatDark: "#222" };
const block = (x, w, h, wall, seed) => { const r = random(seed); let o = '<path d="M' + x + ",110V" + (110 - h) + "h" + w + 'V110Z" fill="' + wall + '"/><path d="M' + (x - 8) + "," + (110 - h) + "h" + (w + 16) + 'v-13q-20,-9 -40,-2t-40,0t-40,-2H' + (x - 8) + 'Z" fill="#e6effa"/>'; for (let y = 134 - h; y < 40; y += 58) for (let k = x + 22; k < x + w - 36; k += 54) o += '<rect x="' + k + '" y="' + y + '" width="26" height="34" fill="' + (r() > .5 ? "#ffd477" : "#1d2750") + '"/>'; return o; };
/* The street outside: he falls at x -220, the door is at x 780. */
const OUTSIDE = '<rect x="-520" y="-220" width="1900" height="440" fill="url(#grNight)"/>' + block(-560, 210, 230, "#39406f", 3) + block(-320, 170, 170, "#4a4578", 8) + block(-110, 230, 250, "#3a4675", 21) + block(160, 180, 190, "#4c3f70", 34) + block(400, 860, 300, "#7a4a5c", 55) + '<path d="M-520,108H1400V230H-520Z" fill="url(#grIce)"/><path d="M-520,110H1400" stroke="#fff" stroke-width="6"/><path d="M-430,150h120M-260,184h170M-20,146h150M190,178h190M440,150h120M600,190h140" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>' +
  '<g transform="translate(70,0)"><circle cy="-120" r="130" fill="url(#ptLamp)" opacity=".8"/><path d="M0,112V-104" stroke="#1d2338" stroke-width="8"/><path d="M-19,-104H19L12,-142H-12Z" fill="#ffe9b0" stroke="#1d2338" stroke-width="4"/></g>' +
  '<g transform="translate(800,0)"><circle cy="20" r="190" fill="url(#ptLamp)" opacity=".75"/><rect x="-62" y="-104" width="124" height="214" fill="#2a1a1c"/><rect x="-52" y="-94" width="104" height="204" fill="#b9503f"/><rect x="-36" y="-78" width="72" height="78" rx="5" fill="#ffe2a4"/><path d="M0,-78V0" stroke="#b9503f" stroke-width="6"/><circle cx="36" cy="22" r="6" fill="#f0c86a"/><path d="M-78,110H78V124H-78Z" fill="#c9bfae"/><rect x="74" y="-60" width="46" height="36" rx="5" fill="#fffdf6"/><text x="97" y="-34" font-size="25" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>12</text></g>';
const SHUT = '<g transform="translate(0,0)"><path d="' + SHELL + '" fill="' + BLUE + '"/>' + RIM + '<path d="' + SHELL + '" fill="url(#grShine)"/><g transform="translate(0,-66)">' + LID + '</g></g>';
const PANEL = '<g data-s="panel"><g clip-path="url(#grPanel)"><g data-s="view">' + OUTSIDE + '<g data-s="trace"><path data-s="skid" d="" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 16"/></g><g data-s="faller">' + toon("Mini", MINI) + '</g><g data-s="flying">' + SHUT + '</g></g></g><rect x="-500" y="-215" width="1000" height="430" rx="22" fill="none" stroke="#fffdf8" stroke-width="9"/></g>';
const CHAT = '<g data-s="chat"><rect x="-300" y="-290" width="600" height="580" rx="44" fill="#1b2233"/><rect x="-282" y="-272" width="564" height="544" rx="30" fill="#dfe9e4"/><path d="M-282,-190V-242Q-282,-272 -252,-272H252Q282,-272 282,-242V-190Z" fill="#2f7a68"/><circle cx="-232" cy="-231" r="25" fill="#ffd45e"/><path d="M-232,-248l5,12l13,1l-10,8l3,13l-11,-7l-11,7l3,-13l-10,-8l13,-1Z" fill="#c4553f"/><text x="-192" y="-219" font-size="33" fill="#fff" ' + FONT + '>Silvester bei Lena</text>' +
  '<g data-s="msg"><path d="M-256,-166H200Q222,-166 222,-144V56Q222,78 200,78H-234Q-256,78 -256,56Z" fill="#fff"/><g data-s="msgA"><text x="-232" y="-114" font-size="38" fill="#1f2a3c" ' + FONT + '>Bringt etwas mit,</text><text x="-232" y="-56" font-size="38" fill="#2f7a68" ' + FONT + '>zum Beispiel</text><text x="26" y="-56" font-size="38" fill="#1f2a3c" ' + FONT + '>einen</text></g><g data-s="msgB"><text font-size="38" fill="#c4553f" ' + FONT + '>Nudelsalat!</text></g></g>' +
  [["Mache ich!", "#ffe3b0"], ["Ich auch!", "#d7f2c4"], ["Gern!", "#cfe4ff"], ["Ja, klar!", "#ffd3d8"]].map(([s, c], i) => '<g data-s="reply' + i + '" transform="translate(' + [-118, 130, -134, 126][i] + "," + [130, 152, 206, 226][i] + ')"><rect x="-' + (s.length * 10 + 24) + '" y="-31" width="' + (s.length * 20 + 48) + '" height="58" rx="18" fill="' + c + '"/><text y="9" font-size="30" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>' + s + '</text></g>').join("") + '</g>';
/* One word, two slides. */
const half = (x, tone, head, foot, what) => '<g transform="translate(' + x + ',0)"><rect x="-190" y="-160" width="380" height="330" rx="22" fill="#fffdf8"/><path d="M-190,-106V-138Q-190,-160 -168,-160H168Q190,-160 190,-138V-106Z" fill="' + tone + '"/><text y="-122" font-size="29" text-anchor="middle" fill="#fff" ' + FONT + '>' + head + '</text>' + what + '<text y="148" font-size="28" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + foot + '</text></g>';
const MEANT = '<g data-s="meant"><g data-s="meantA">' + half(-206, "#2f5d8a", "ein guter Rutsch", "über das Eis", '<rect x="-172" y="-92" width="344" height="196" rx="10" fill="url(#grNight)"/><path d="M-172,40H172V94Q172,104 162,104H-162Q-172,104 -172,94Z" fill="url(#grIce)"/><path d="M-150,66H-28M-130,84H-50M-146,48H-60" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g transform="translate(52,74) rotate(-5)">' + SHUT + '</g>') + '</g>' +
  '<g data-s="meantB">' + half(206, "#a8455f", "Guten Rutsch!", "ins neue Jahr", '<rect x="-172" y="-92" width="344" height="196" rx="10" fill="url(#grNight)"/><g transform="translate(-94,-30) scale(.62)">' + room.burst("cardA", "#ffd45e", "#fff6d0") + '</g><g transform="translate(98,-40) scale(.5)">' + room.burst("cardB", "#ff7a8a", "#ffd0d6") + '</g><g transform="translate(0,-8)"><circle r="60" fill="url(#ptGold)"/><circle r="52" fill="#fffaf0"/><path d="M0,8V-30M0,8V-42" stroke="#2b1a1f" stroke-width="7" stroke-linecap="round"/><circle r="6" fill="#c9443f"/></g><text y="96" font-size="44" text-anchor="middle" fill="#ffd45e" ' + FONT + '>2027</text>') + '</g></g>';

const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + PAINT + '</defs><g data-s="world">' + room.ROOM + him.back + her.back + room.BUFFET + '<g transform="translate(1206,' + room.BEHIND + ')">' + BOTTLE + '</g>' + g("spare", '<g transform="translate(1246,512) scale(.9)">' + GLASS + '</g><g transform="translate(1276,522) scale(.9)">' + GLASS + '</g>') +
      g("lidDown", '<g transform="translate(742,568) rotate(3) scale(.62)">' + LID + '</g>') + SIX.map((b, i) => (b ? g("bowl" + i, b) : "")).join("") + him.armF + her.armF + g("bowl3", bowl(BLUE, RIM, 31) + TAG) + g("fork", FORK) + g("glassA", GLASS) + g("glassB", GLASS) + him.armN + her.armN + X.map((x, i) => g("no" + i, '<circle r="25" fill="#fff" stroke="#d9711c" stroke-width="4"/><text y="11" font-size="31" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>' + (i + 1) + '</text>')).join("") + room.GLOW + g("label", "") + '</g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#0c1024"/>' + PANEL + CHAT + MEANT + '<rect data-s="cut" width="1280" height="720" fill="#0c1024"/>';
}

function marks(T) {
  const at = T.at, end = T.end;
  return { fall: at(2) - .55, slip: at(2, 5) - .15, back: at(2, 6) - .05, try1: at(10) - 4.1, try2: at(10) - 2.3, grab: at(12, 5) - .1, turn: at(12, 9), again: at(13, 1) - .2, door: at(13, 12), pun: at(14, 9) - .1, both: end(14) + .35, midnight: end(15) + 1 };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T), count = [0, 1, 2, 3, 4, 5].map((i) => ["dot", at(6, i), .22]);
  return { beds: [["party", 0, m.midnight, .13], ["wind", m.fall, m.back, .12], ["party", m.midnight, T.duration, .06]],
    cues: [["door", .1, .2], ["slip", m.slip, .4], ["glide", m.slip + .75, .3], ...count, ["dot", at(7, 5), .2], ["dot", at(7, 5) + 1.1, .16], ["dot", at(7, 5) + 1.6, .16], ["clink", m.try1 + .15, .25], ["crunch", m.try1 + 1.1, .16], ["clink", m.try2 + .15, .25], ["crunch", m.try2 + 1.1, .2], ["clink", m.grab + .1, .16], ["page", m.turn - .3, .2], ["glide", m.again + .3, .35], ["glide", m.again + 1.5, .3], ["knock", m.door + .1, .3],
      ["ding", m.midnight + .3, .3], ["rocket", m.midnight + .1, .35], ["rocket", m.midnight + 1.2, .3], ["clink", m.midnight + 2.1, .4], ["ding", m.midnight + 2, .22], ["rocket", m.midnight + 2.6, .28], ["rocket", m.midnight + 4, .26], ["ding", m.midnight + 3.8, .18]] };
};

export function stage(svg, T, api) {
  /* clothes first: they bring nodes of their own */
  const PARTY = { top: "#1f7a68", topLit: "#4fb09a", topDark: "#0f473d", topFar: "#186456" };
  dress(svg, "Lena", { top: PARTY, print: NECKLACE, hat: HAT("#e2b04a", "#c23b5a") }); dress(svg, "Jonas", { print: SNOWY, hat: SNOWHAIR + '<g data-s="hisHat">' + HAT("#c23b5a", "#ffe08a") + '</g>' });
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x));

  /* Hands, measured from the neck; +x is towards the other person. */
  const JN = [36, 236], JF = [104, 224], REST = [62, 236], RESTF = [138, 226], TALK = [56, 112], TALKF = [208, 96], MOUTH = [94, -10], HOLD = [72, 188], HOLDF = [208, 176], party = m.midnight;
  const bite = (a, x) => [[a, x, .4], [a + .55, MOUTH, .5], [a + 1.15, [84, 70], .35]];
  const him = {
    x: track(400, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1, 6), -3, .3], [at(1, 10), 2, .4], [m.back, -2, 0], [at(2, 8), 4, .4], [at(3), 2, .4], [at(3, 9), -4, .3], [at(4), -4, .2], [at(4, 2), 4, .4], [at(5), 0, .4], [at(5, 3), 6, .5], [at(6), 6, .3], [at(6, 6), -3, .3], [at(7), 0, .4], [at(8), 4, .3], [at(8, 2), -3, .3], [at(8, 5), 2, .4], [at(9), 0, .4], [at(9, 5), 4, .4], [m.try1, 8, .4], [m.try1 + .6, 1, .4], [m.try2, 9, .4], [m.try2 + .6, 1, .4], [at(10), 6, .3], [at(10, 6), -2, .4], [at(11), 3, .4], [at(12), 5, .3], [m.grab - .1, 8, .3], [m.grab + .5, 1, .5], [m.turn, -4, .3], [at(13), 2, .4], [at(14), 2, .3], [at(15), 2, .4], [party, 2, 0], [party + 1.6, 6, .4], [party + 3, 1, .8]]),
    tilt: track(0, [[at(1, 2), 5, .4], [at(1, 9), -4, .3], [m.back, 6, 0], [at(2, 10), -5, .3], [at(3, 5), 5, .3], [at(3, 9), -9, .2], [at(4, 2), 5, .3], [at(4, 6), -4, .3], [at(5, 3), 8, .4], [at(6), 5, .3], [at(6, 3), 8, .5], [at(6, 6), -8, .2], [at(6, 8), 5, .3], [at(7, 6), 8, .4], [at(8), -7, .2], [at(8, 2), 7, .3], [at(8, 5), 3, .3], [at(8, 10), -5, .3], [at(9, 3), 6, .4], [m.try1, 9, .3], [m.try1 + .6, -2, .3], [m.try1 + 1.2, 7, .3], [m.try2, 10, .3], [m.try2 + .6, -2, .3], [m.try2 + 1.2, -7, .3], [at(10), 6, .3], [at(10, 6), -6, .4], [at(10, 10), 7, .3], [at(11, 4), 6, .4], [at(11, 10), -4, .3], [at(12), -7, .2], [m.grab, 10, .4], [m.turn, -8, .2], [at(12, 11), 5, .3], [at(13), 7, .3], [at(14), -5, .3], [at(14, 5), 5, .3], [at(15, 2), 5, .4], [at(15, 6), -4, .4], [party, 4, 0], [party + 1.6, 7, .4], [party + 3.2, -6, .6]]),
    turn: track(.75, [[party + 3, .5, .6]]), lookX: track(.8, [[at(5, 3), .3, .3], [at(6), -1, .3], [at(6, 5), .9, 1.6], [m.try1, .3, .3], [m.try1 + 1.4, .8, .3], [m.try2, .6, .3], [m.try2 + 1.3, .3, .3], [at(10), .7, .3], [m.grab, .5, .3], [at(13), .8, .3]]),
    lookY: track(0, [[at(2, 10), .5, .3], [at(3), 0, .3], [at(5, 3), .9, .3], [at(6, 6), .2, .3], [at(7, 5), 0, .3], [m.try1, 1, .3], [m.try1 + .6, 0, .3], [m.try2, 1, .3], [m.try2 + .7, 0, .3], [at(10), .9, .3], [at(10, 6), 0, .3], [at(12, 5), .9, .3], [at(12, 7), 0, .2], [m.turn, 1, .2], [at(12, 11), .4, .3], [at(13), 0, .3], [at(14, 2), .6, .3], [at(14, 7), 0, .3], [party + 3, -.4, .5]]),
    brow: track(.6, [[at(1, 9), 1.2, .3], [m.back, 1, 0], [at(3), .8, .3], [at(3, 9), 1.8, .15], [at(4, 2), 1.1, .3], [at(5, 3), 1.2, .4], [at(6, 6), 1.8, .2], [at(7), 1, .4], [at(8), 1.7, .2], [at(8, 2), 1.4, .3], [at(8, 5), .8, .4], [at(9, 5), 1.2, .3], [m.try1 + 1.1, .2, .3], [m.try2 + .1, .8, .3], [m.try2 + 1.1, 1.9, .2], [at(10, 6), 1.2, .4], [at(12), 1.7, .2], [at(12, 5), .9, .3], [m.turn, 2, .15], [at(13, 3), 1.5, .4], [at(14), 1.3, .3], [at(15), 1, .4], [party, 1.1, 0]]),
    frown: track(0, [[m.back, -.7, 0], [at(3, 9), .3, .2], [at(4), .6, .2], [at(4, 6), -.4, .3], [at(5, 3), 0, .4], [at(8, 5), -.5, .3], [m.try1 + 1.1, .5, .3], [m.try2, 0, .3], [at(12, 5), .4, .3], [m.turn, -.2, .2], [at(14), 0, .3]]),
    smile: track(.3, [[at(1, 9), -.2, .3], [m.back, -.6, 0], [at(3, 9), -.4, .2], [at(4, 6), -.3, .3], [at(5, 3), 0, .4], [at(6, 6), .3, .3], [at(7, 5), .1, .3], [at(8, 2), .3, .3], [at(8, 10), .7, .4], [at(9, 5), .8, .3], [m.try1 + 1.1, -.2, .3], [m.try2, .3, .3], [m.try2 + 1.1, 1.1, .3], [at(11), .7, .4], [at(12), .1, .2], [m.turn, .9, .3], [at(13, 4), .6, .3], [at(14), 1.1, .3], [party, 1.2, 0]]),
    eyes: track(.95, [[at(3, 9), 1.3, .15], [at(4, 3), 1, .3], [at(6, 6), 1.3, .2], [at(7), .95, .4], [at(8), 1.2, .2], [at(8, 4), .95, .3], [m.try1 + .9, .7, .2], [m.try2, .95, .3], [m.try2 + .8, .1, .2], [m.try2 + 1.2, 1.25, .2], [at(10, 6), .95, .4], [at(12), 1.2, .2], [m.turn, 1.35, .15], [at(13), 1, .4], [party, .95, 0]]),
    handN: track(JN, [[at(1) - .8, [48, 170], .3], [at(1, 7), [40, 190], .3], [m.back, TALK, 0], [at(2, 10), [70, 150], .3], [end(2) + .1, JN, .5], [at(4), TALK, .2], [at(4, 5), [44, 120], .3], [end(4), JN, .5], [at(6, 6), TALK, .25], [end(6), JN, .5], [at(8, 1), [46, 96], .3], [at(8, 5), JN, .5], [at(9, 6), [84, 150], .5], ...bite(m.try1, [24, 214]), ...bite(m.try2, [152, 186]), [at(10), [84, 118], .3], [at(10, 5), [78, 104], .4], [at(11), [82, 168], .5], [end(11), JN, .4], [m.grab - .2, [126, 244], .4], [m.grab + .3, HOLD, .5], [end(14) + .2, [126, 240], .5], [end(14) + .6, JN, .5], [party, [48, 240], 0]]),
    handF: track(JF, [[at(1, 3), [200, 130], .4], [at(1, 9), JF, .5], [m.back, TALKF, 0], [at(2, 8), [214, 130], .3], [end(2) + .1, JF, .5], [at(4), TALKF, .2], [at(4, 5), [216, 84], .3], [end(4), JF, .5], [at(6), [206, 130], .3], [at(6, 5), [220, 110], 1.6], [at(6, 6), [208, 84], .25], [end(6), JF, .5], [at(8, 5), [206, 92], .3], [end(8), JF, .5], [at(10), [196, 176], .3], [at(10, 6), [214, 92], .4], [end(10), JF, .5], [at(12), TALKF, .2], [m.grab - .2, [192, 226], .4], [m.grab + .3, HOLDF, .5], [end(14) + .2, [192, 224], .5], [end(14) + .6, JF, .5], [party, [188, 120], 0], [party + 1.5, [214, 66], .5], [party + 2.6, [190, 104], .7]])
  };
  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1), 5, .3], [at(1, 6), 2, .3], [at(1, 10), 6, .3], [at(2), 2, .4], [at(3), 4, .4], [at(3, 9), -3, .2], [at(4), 0, .4], [at(5), 6, .3], [at(5, 3), 1, .4], [at(6), 0, .4], [at(7), -2, .3], [at(7, 5), 4, .4], [at(8), 1, .4], [at(9), 0, .3], [at(9, 5), 5, .4], [m.try2 + 1.2, 6, .4], [at(10, 6), 0, .4], [at(11), -2, .3], [at(11, 6), 3, .4], [at(12), 0, .3], [m.turn, 6, .3], [at(13), -4, .2], [at(13, 11), 3, .3], [at(14), 1, .4], [at(15), 5, .4], [party, 3, 0], [party + 1.6, 6, .4], [party + 3, 1, .8]]),
    tilt: track(0, [[at(1), -5, .3], [at(1, 6), 6, .3], [at(1, 10), -5, .3], [at(2, 6), 7, .4], [at(3), -5, .3], [at(3, 5), 6, .3], [at(3, 9), -7, .2], [at(4), -3, .3], [at(4, 6), 6, .4], [at(5), 9, .3], [at(5, 3), 4, .3], [at(5, 8), -5, .3], [at(6, 6), 6, .3], [at(7), -7, .3], [at(7, 5), 5, .3], [at(7, 9), -4, .3], [at(8, 5), 6, .4], [at(9), 7, .3], [at(9, 4), -4, .3], [at(9, 9), 6, .3], [m.try1 + 1.1, 9, .4], [m.try2 + 1.1, -4, .4], [at(10, 8), 5, .4], [at(11), -7, .3], [at(11, 4), 5, .3], [at(11, 9), -4, .3], [at(12, 5), 7, .4], [m.turn, -8, .2], [at(13, 1), 4, .3], [at(14), 7, .4], [at(14, 7), -5, .4], [at(15), 5, .3], [at(15, 7), -6, .3], [at(15, 12), 5, .3], [party, 5, 0], [party + 1.6, 7, .4], [party + 3.2, -6, .6]]),
    turn: track(.75, [[party + 3, .5, .6]]), lookX: track(.8, [[at(5, 5), .4, .3], [at(6), .8, .3]]),
    lookY: track(0, [[at(1, 6), .7, .3], [at(1, 9), 0, .3], [at(5, 3), .8, .3], [at(6), .3, .3], [at(7, 5), 0, .3], [m.try1, .7, .3], [m.try1 + .8, 0, .3], [m.try2, .7, .3], [m.try2 + .8, 0, .3], [at(10, 2), .8, .3], [at(11), 0, .3], [at(11, 5), .7, .3], [at(11, 10), 0, .3], [m.grab + .4, .7, .3], [at(13), 0, .2], [party + 3, -.4, .5]]),
    brow: track(.6, [[at(1, 6), 1.7, .2], [at(1, 10), 1, .3], [at(2, 6), .9, .3], [at(3), 1.4, .3], [at(3, 9), 1.8, .2], [at(4), 1, .3], [at(5), 1.1, .3], [at(6, 6), .9, .3], [at(7), 1.4, .3], [at(8), .8, .4], [at(9, 9), 1.4, .3], [m.try2 + 1.1, 1.5, .3], [at(11), 1.6, .3], [at(11, 5), 1, .3], [at(12, 5), 1.2, .3], [m.turn, 2, .15], [at(13, 4), 1.4, .3], [at(14, 8), .9, .4], [at(15, 7), 1.3, .3], [party, 1.1, 0]]),
    frown: track(0, [[at(1, 9), -.5, .3], [at(3), 0, .3], [at(5), -.6, .3], [at(5, 3), 0, .3], [at(7), -.5, .3], [at(8), 0, .4], [at(11), -.3, .3], [at(12), 0, .3]]),
    smile: track(.9, [[at(1, 6), .4, .3], [at(1, 9), -.1, .3], [at(2, 6), 0, .3], [at(3), .3, .3], [at(3, 9), 1.2, .2], [at(4), .5, .3], [at(4, 6), .2, .3], [at(5), 0, .2], [at(5, 6), .8, .3], [at(7), .2, .3], [at(8, 8), .8, .4], [at(9, 4), 1, .3], [at(11), .2, .3], [at(11, 6), .5, .3], [at(12), .3, .3], [m.turn, .6, .2], [at(13, 3), 1, .3], [at(15), 1.1, .3], [party, 1.2, 0]]),
    eyes: track(.95, [[at(1, 6), 1.25, .15], [at(1, 10), 1, .3], [at(3, 9), 1.2, .15], [at(4), .95, .3], [m.try2 + 1.1, 1.1, .3], [at(11), 1, .3], [m.turn, 1.35, .15], [at(13, 3), 1, .3], [at(14, 9), .8, .3], [party, .9, 0]]),
    handN: track(REST, [[at(1), TALK, .3], [at(1, 6), [70, 130], .3], [end(1), REST, .5], [at(3), [58, 118], .3], [at(3, 5), REST, .5], [at(5), [128, 130], .3], [at(5, 3), [150, 168], .4], [at(5, 7), TALK, .4], [end(5), REST, .5], [at(7), [48, 100], .3], [at(7, 6), [72, 128], .4], [end(7) + .2, REST, .5], [at(9, 5), [140, 160], .3], [at(9, 9), REST, .5], [at(11), TALK, .3], [at(11, 4), [150, 164], .4], [at(11, 8), REST, .5], [at(13), [44, 104], .15], [end(13) + .2, REST, .5], [at(15, 6), [58, 112], .3], [end(15) + .2, REST, .5], [party, [48, 240], 0]]),
    handF: track(RESTF, [[at(1), TALKF, .3], [at(1, 9), [200, 120], .3], [end(1), RESTF, .5], [at(3, 9), [198, 82], .2], [end(3) + .1, RESTF, .5], [at(5, 7), TALKF, .4], [end(5), RESTF, .5], [at(7), [200, 88], .3], [at(7, 6), [214, 110], .4], [end(7) + .2, RESTF, .5], [at(9), [204, 100], .3], [at(9, 4), RESTF, .5], [at(11), TALKF, .3], [at(11, 4), RESTF, .4], [at(13), [198, 82], .15], [end(13) + .2, RESTF, .5], [at(15, 6), [206, 88], .3], [end(15) + .2, RESTF, .5], [party, [188, 120], 0], [party + 1.5, [214, 66], .5], [party + 2.6, [190, 104], .7]])
  };

  const camera = track([640, 350, 1.04], [
    [at(1) - .6, [640, 300, 1.25], 1.2], [at(1, 5), [440, 260, 1.55], .7], [at(1, 9) - .1, [850, 260, 1.5], 0], [m.back - .1, [430, 260, 1.6], 0], [at(3) - .15, [850, 260, 1.5], 0], [at(3, 5), [850, 250, 1.62], .8], [at(4) - .15, [430, 260, 1.55], 0], [at(5) - .12, [850, 270, 1.45], 0], [at(5, 3), [640, 380, 1.12], .8],
    [at(6) - .2, [570, 350, 1.12], .4], [at(6, 5), [720, 350, 1.12], 2.4], [at(6, 6) - .05, [450, 270, 1.45], 0], [at(7) - .12, [850, 260, 1.5], 0], [at(8) - .12, [430, 260, 1.55], 0], [at(9) - .12, [850, 260, 1.45], 0], [at(9, 5), [700, 310, 1.2], .8],
    [m.try1 - .1, [450, 226, 1.75], 0], [m.try2 - .1, [510, 288, 1.4], .6], [m.try2 + 1, [450, 256, 1.6], .6], [at(10) - .1, [560, 330, 1.17], .5], [at(10, 6), [470, 280, 1.45], .7], [at(11) - .12, [850, 260, 1.5], 0], [at(12) - .12, [430, 260, 1.6], 0], [m.grab, [510, 285, 1.4], .6], [m.turn - .05, [530, 268, 1.55], .5], [at(13) - .12, [850, 260, 1.55], 0],
    [at(14) - .15, [600, 330, 1.2], 0], [at(15) - .15, [870, 250, 1.45], 0], [at(15, 7), [760, 280, 1.2], 1.4], [party, [640, 230, 1.55], 0], [party + .3, [640, 300, 1.12], 5]
  ]);
  /* overlays: [from, to] */
  const over = (a, b) => track(0, [[a, 1, .3], [b, 0, .28]]);
  const panel = track(0, [[m.fall, 1, .3], [m.back, 0, .25], [m.again, 1, .3], [end(13) + .75, 0, .28]]), chat = track(0, [[at(7, 5) - .3, 1, .3], [at(8) - .3, 0, .25], [at(8, 10) - .35, 1, .3], [end(8) + .6, 0, .28]]), meant = over(m.pun, at(15) - .35), meantB = track(0, [[m.both, 1, .3]]);
  const cut = track(0, [[party - .3, 1, .28], [party + .02, 0, .5]]);
  const thaw = track(1, [[at(4), .85, 3], [at(6), .5, 4], [at(8), 0, 5]]);
  const labels = [
    { at: at(3, 2), text: "der Nudelsalat", x: 782, y: 446, up: true, until: 0 }, { at: at(5, 10) - .1, text: "der Nudelsalat", x: 600, y: 444, up: true, until: 1.3 }, { at: at(10, 4), text: "die Schüssel", x: 600, y: 568, up: false, until: 1.5 }, { at: at(14, 2) - .1, text: "der Deckel", x: 742, y: 550, up: true, until: 1.6 }
  ].filter((l) => l.until);

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), poseMini = toonPuppet(svg, "Mini", MINI), alive = room.alive(n, api.calm);
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; }, between = (t, a, b) => t >= a && t < b;
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const angle = track(35, [[m.try1, 100, 0], [m.try1 + .5, -150, .5], [m.try1 + 1.15, -40, .35], [m.try2, 50, .4], [m.try2 + .5, -150, .5], [m.try2 + 1.15, -40, .35], [at(10), -30, .3], [at(11), 20, .5]]);
  const minutes = track(710, [[at(9), 713, 0], [at(12), 716, 0], [at(15) - .2, 719, 0], [party, 720, 0]]);

  /* The fall, on a clock of its own: 0 he slips, 1.9 the bowl is out of the first picture. */
  function street(t) {
    const second = t >= m.again - .1, s = t - m.slip, down = second ? 1 : clamp(s / .55), walkX = second ? -220 : lerp(-350, -220, clamp((t - m.fall) / (m.slip - m.fall)));
    const p = { x: walkX + down * 26, y: 146, dir: 1, step: !second && s < 0 ? 1 : 0, stride: walkX * .07, hop: second ? 0 : Math.sin(down * Math.PI) * 46, lean: 0, tilt: second ? 12 + Math.sin(t * 2) * 3 : 0, lookX: 1, lookY: second ? .4 : 0, brow: down ? 2 : .6, worry: down ? 1 : 0, smile: down ? -.6 : .8, eyes: down ? 1.2 : 1, mouth: down && !second ? [.8, 0, .6] : [0, 0, 0], near: down ? [-30, -70 + 10 * Math.sin(t * 9)] : [66, 30], far: down ? [60, -70] : [84, 26], hat: 0, scarf: 0 };
    poseMini(p); const e = down * down * (3 - 2 * down); n.faller.setAttribute("transform", "rotate(" + f(-74 * e) + "," + f(p.x) + ",146) translate(0," + f(e * -14) + ")");
    /* the bowl: in his hands, through the air, then along the ice */
    let bx, by, r = 0;
    if (second) { const k = clamp((t - m.again - .25) / (m.door - m.again)); bx = lerp(150, 792, 1 - Math.pow(1 - k, 2)); by = 160; r = Math.sin(t * 9) * 5 * (1 - k); }
    else if (s < 0) { bx = p.x + 62; by = 146 - 96 + Math.abs(Math.sin(p.stride)) * -4; }
    else if (s < .7) { const k = s / .7; bx = lerp(-158, 60, k); by = lerp(50, 160, k) - Math.sin(k * Math.PI) * 130; r = k * 24 * Math.sin(k * 6); }
    else { bx = 60 + (s - .7) * 640; by = 160; r = Math.sin(s * 14) * 4; }
    move("flying", bx, by, " rotate(" + f(r) + ") scale(.6)");
    const start = second ? -100 : 60, on = second || s > .75; show("trace", on); if (on) n.skid.setAttribute("d", "M" + start + ",168H" + f(Math.max(start, bx - 62)));
    const v = second ? track(0, [[m.again + .35, 560, m.door - m.again - .3]])(t) : 0; move("view", -v, 0);
  }

  return function render(t) {
    alive(t, { minutes: minutes(t), since: t - party });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t), late = t >= party;
    const forkHeld = between(t, at(9, 6) + .4, end(11)), carried = between(t, m.grab + .15, end(14) + .5);
    a.gripN = forkHeld || carried ? "hold" : "open"; a.gripF = carried || late ? "hold" : between(t, at(6), at(6, 6)) || between(t, at(10), at(10, 6)) ? "point" : "open";
    b.gripN = between(t, at(5, 3), at(5, 7)) || between(t, at(9, 5), at(9, 9)) || between(t, at(11, 4), at(11, 8)) ? "point" : "open"; b.gripF = late ? "hold" : "open";
    [m.try1, m.try2].forEach((q) => { if (between(t, q + .75, q + 1.1)) a.mouth = [.5, 0, .3]; if (between(t, q + 1.15, q + 1.75)) a.mouth = [.05 + .05 * Math.sin(t * 16), .3 * Math.sin(t * 16), .3]; });
    const ha = poseHim(a), hb = poseHer(b), wet = thaw(t); show("snowBody", wet > .02); show("snowHead", wet > .02); n.snowBody.setAttribute("opacity", f(Math.min(1, wet * 1.4))); n.snowHead.setAttribute("opacity", f(Math.min(1, wet * 1.4))); show("hisHat", late);

    /* the table: each bowl gives a little jump when it is counted */
    X.forEach((bx, i) => {
      const c = at(6, i), jump = Math.max(0, Math.sin(clamp((t - c) / .3) * Math.PI)) * 13, seen = clamp((t - c) / .15) * clamp((at(6, 6) + .1 - t) / .2);
      show("no" + i, seen > .01); move("no" + i, bx, 432 - jump, " scale(" + f(.6 + seen * .4) + ")");
      if (i !== 3) return move("bowl" + i, bx, room.TABLE - jump);
      const up = track(0, [[m.grab + .15, 1, .5], [end(14) + .1, 0, .4]])(t), hx = (ha.N[0] + ha.F[0]) / 2 + 12, hy = (ha.N[1] + ha.F[1]) / 2, spin = clamp((t - m.turn + .45) / .5), sx = Math.max(.08, Math.abs(1 - 2 * spin));
      move("bowl3", lerp(bx, hx, up), lerp(room.TABLE, hy + 44, up) - jump, " scale(" + f(spin > 0 && spin < 1 ? .9 + sx * .1 : 1) + ",1)"); show("tag", spin >= .5); if (spin >= .5) n.tag.setAttribute("transform", "scale(" + f(clamp(spin * 2 - 1) || .01) + ",1)");
    });
    show("fork", forkHeld); show("bite", between(t, m.try1 + .4, m.try1 + 1) || between(t, m.try2 + .4, m.try2 + 1)); move("fork", ha.N[0] + 16, ha.N[1] - 2, " rotate(" + f(angle(t)) + ")");
    show("glassA", late); show("glassB", late); show("spare", !late); move("glassA", ha.F[0] + 22, ha.F[1] + 4, " rotate(" + f(4) + ")"); move("glassB", hb.F[0] - 22, hb.F[1] + 4, " rotate(-4)");

    /* laid over the picture */
    const fade = (key, v, px, py, size) => { show(key, v > .01); n[key].setAttribute("opacity", f(v)); move(key, px, py, " scale(" + f(size * (.9 + .1 * v)) + ")"); };
    const pv = panel(t), cv = chat(t), mv = meant(t), dim = Math.max(pv, cv, mv); show("dim", dim > .01); n.dim.setAttribute("opacity", f(dim * .6));
    fade("panel", pv, 640, 350, 1.14); if (pv > .01) street(t);
    fade("chat", cv, 640, 360, 1.06);
    if (cv > .01) { const only = track(0, [[at(8, 12), 1, .45]])(t), hide = track(0, [[at(7, 5) - .1, 1, .2]])(t); n.msgA.setAttribute("opacity", f(hide * (1 - only * .86))); const k = track(0, [[at(7, 11) - .1, 1, .2]])(t); n.msgB.setAttribute("opacity", f(k)); move("msgB", lerp(-232, -234, only), lerp(8, 30, only), " scale(" + f(1 + only * .92) + ")"); [0, 1, 2, 3].forEach((i) => { const r = clamp((t - end(7) - .1 - i * .28) / .2); show("reply" + i, r > .01); n["reply" + i].setAttribute("opacity", f(r)); }); }
    fade("meant", mv, 640, 356, 1.42); const mb = meantB(t); n.meantA.setAttribute("transform", "translate(" + f((1 - mb) * 206) + ",0)"); show("meantB", mb > .01); n.meantB.setAttribute("opacity", f(mb)); if (mb > .01) { room.spark(n.cardA, 0, 0, 1, api.calm ? .8 : (t - m.both) % 1.8); room.spark(n.cardB, 0, 0, 1, api.calm ? .8 : (t - m.both + .9) % 1.8); }
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));
    const l = dim > .3 ? null : labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
