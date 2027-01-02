/*
 * Falsch verbunden.
 *
 * He says forty-two and writes what he hears first: the two. So the telephone finds somebody else, and she
 * is glad that he calls. The card shows why: the ones are heard first, but written last.
 */

import { figure, puppet, dress } from "../engine/cast.js";
import { toon, toonPuppet } from "../engine/toons.js";
import { track, lerp } from "../engine/timeline.js";
import * as shop from "../engine/places/bikeshop.js";

export const gaps = { 1: 2, 2: .6, 3: .5, 4: .6, 5: .6, 6: .8, 7: .5, 8: .6, 9: 3, 10: 1.3, 11: .7, 12: .5, 13: .8, 14: .7, 15: 3 };
export const tail = 7.5;
export const extras = [];
export const words = [
  ["das Geräusch, die Geräusche", "noise, noises"], ["reparieren", "to repair"], ["Ich schaffe es heute nicht.", "I won't manage it today."], ["zur Probe", "as a test"], ["klingeln", "to ring"], ["vertauschen (vertauscht)", "to swap round (swapped)"], ["öfter", "more often"], ["Falsch verbunden!", "Wrong number!"],
  ["Könnten Sie das bitte wiederholen?", "Could you repeat that, please?"], ["Das war zu schnell für mich.", "That was too fast for me."], ["Wie ist Ihre Nummer?", "What's your number?"]
];

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"', TWO = "#d9711c", FOUR = "#2f6fa8", INK = "#2b3b5c";
const COAT = { top: "#3f7d6c", topLit: "#6fae9a", topDark: "#225046", topFar: "#346a5b" };

/* ---- things ---- */

const APRON = '<path d="M-36,4L-40,84M40,2L46,84" stroke="#6b3f22" stroke-width="11"/><path d="M-50,78Q2,92 56,78L62,150Q90,176 90,274Q0,290 -98,274Q-96,176 -60,150Z" fill="#a8683a" stroke="#5d3a1e" stroke-width="3" stroke-linejoin="round"/><path d="M-46,86Q2,98 52,86" fill="none" stroke="#e6b07a" stroke-width="2.500" stroke-dasharray="6 5"/><path d="M-24,112H32V160Q4,170 -24,160Z" fill="#96582e" stroke="#5d3a1e" stroke-width="2.500"/><path d="M14,118V92Q8,84 12,76M14,92Q24,84 20,76" fill="none" stroke="#cfd8dc" stroke-width="7" stroke-linecap="round"/><path d="M-24,112H32V130H-24Z" fill="#96582e"/><path d="M-20,118H28" stroke="#e6b07a" stroke-width="2" stroke-dasharray="5 4"/>';
const SCARF = '<path d="M-44,2C-26,26 30,28 46,0L52,26C34,54 -30,54 -52,28Z" fill="#f0c34e" stroke="#a87a1c" stroke-width="2.500"/><path d="M-14,40L-26,128L10,132L14,42Z" fill="#f0c34e" stroke="#a87a1c" stroke-width="2.500"/><path d="M-22,104L10,108M-19,84L11,88M-38,14L-44,34M-8,26L-10,48M26,22L32,44" stroke="#c9553f" stroke-width="6"/>';
const MOBILE = '<path d="M-20,-46Q-20,-52 -14,-52H14Q20,-52 20,-46V38Q20,44 14,44H-14Q-20,44 -20,38Z" fill="#23293a" stroke="#0f131d" stroke-width="3"/><path d="M-16,-46V38" stroke="#7fb4e0" stroke-width="3" opacity=".8"/><rect x="-12" y="-45" width="17" height="21" rx="5" fill="#3a4258"/><circle cx="-6" cy="-39" r="3.500" fill="#0c0f16"/><circle cx="-1" cy="-30" r="3.500" fill="#0c0f16"/>';
const BUZZ = '<g data-s="buzz" fill="none" stroke="#e0733c" stroke-width="7" stroke-linecap="round"><path d="M-40,-46q-16,22 0,48M-60,-60q-26,36 0,76M40,-46q16,22 0,48M60,-60q26,36 0,76"/></g>';
const PENCIL = '<path d="M0,0L5,-13L13,-9Z" fill="#f3d9a6"/><path d="M0,0L2,-5L5,-3Z" fill="#2a2420"/><path d="M5,-13L34,-76L42,-72L13,-9Z" fill="#f0b832" stroke="#96691a" stroke-width="1.500"/><path d="M34,-76L38,-85L46,-81L42,-72Z" fill="#e2735c" stroke="#8f3a2c" stroke-width="1.500"/>';
const PAD = '<path d="M-52,-12H44L58,18H-62Z" fill="#8f7f5c" opacity=".5" transform="translate(3,5)"/><path d="M-52,-12H44L58,18H-62Z" fill="#fff6c8" stroke="#b39b4c" stroke-width="2"/><path d="M-50,-12H42L45,-5H-54Z" fill="#c8433a"/><path d="M-52,4H48M-56,11H52" stroke="#d9c988" stroke-width="1.500"/>';
const HELMET = '<ellipse cy="2" rx="66" ry="8" fill="url(#bsShadow)"/><path d="M-60,-8C-66,-62 -22,-80 10,-76C50,-72 68,-42 62,-10Q30,2 0,-4T-60,-8Z" fill="#f0c34e" stroke="#96691a" stroke-width="3"/><path d="M-34,-16C-36,-46 -18,-62 -4,-64M-4,-12C-6,-40 6,-60 20,-64M28,-12C32,-34 36,-50 38,-58" fill="none" stroke="#7a5410" stroke-width="8" stroke-linecap="round"/><path d="M-40,-4Q-30,16 -6,8" fill="none" stroke="#3a3a42" stroke-width="5" stroke-linecap="round"/>';

/* ---- what he writes ---- */

const DIGITS = [..."0171392001"].slice(0, 9), DX = [-196, -162, -128, -94, -48, -14, 20, 66, 100], LAST = [150, 186];
const digit = (key, x, d, tone = INK, size = 58) => '<g data-s="' + key + '"><text x="' + x + '" y="20" font-size="' + size + '" font-style="italic" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + d + '</text></g>';
const sheet = (w, h) => '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="8" fill="#1d120a" opacity=".3" transform="translate(5,8)"/><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff8d2"/><path d="M' + -w / 2 + "," + (-h / 2 + 30) + "V" + (-h / 2 + 8) + "q0,-8 8,-8h" + (w - 16) + "q8,0 8,8v22Z" + '" fill="#c8433a"/>';
const NOTE = '<g data-s="note">' + sheet(470, 190) + '<path d="M-214,36H214M-214,74H214" stroke="#e3d592" stroke-width="3"/><text x="-212" y="-36" font-size="23" fill="#8a7a4a" ' + FONT + '>Fahrrad, rot</text>' + DIGITS.map((d, i) => digit("d" + i, DX[i], d)).join("") +
  '<g data-s="blank"><rect x="130" y="-34" width="76" height="68" rx="10" fill="#ffe08a"/><text x="168" y="22" font-size="58" text-anchor="middle" fill="#c8433a" ' + FONT + '>?</text></g>' + digit("e0", LAST[0], "2", TWO) + digit("e1", LAST[1], "4", FOUR) + '<g data-s="pen"><g transform="scale(1.35)">' + PENCIL + '</g></g></g>';
/* The two figures change places. */
const SWAP = '<g data-s="swap">' + sheet(560, 340) + '<text y="-62" font-size="34" font-style="italic" text-anchor="middle" fill="' + INK + '" ' + FONT + '>0171 392 00</text><path d="M-230,-34H230M-230,108H230" stroke="#e3d592" stroke-width="3"/><g data-s="sw2"><text y="78" font-size="140" font-style="italic" text-anchor="middle" fill="' + TWO + '" ' + FONT + '>2</text></g><g data-s="sw4"><text y="78" font-size="140" font-style="italic" text-anchor="middle" fill="' + FOUR + '" ' + FONT + '>4</text></g><g data-s="wrong"><path d="M150,30L196,76M196,30L150,76" stroke="#c9302f" stroke-width="13" stroke-linecap="round"/></g><g data-s="right"><path d="M146,54L168,78L208,24" fill="none" stroke="#2f8a4f" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
const badge = (x, y, num, tone) => '<circle cx="' + x + '" cy="' + y + '" r="21" fill="' + tone + '" stroke="#fff" stroke-width="4"/><text x="' + x + '" y="' + (y + 9) + '" font-size="27" text-anchor="middle" fill="#fff" ' + FONT + '>' + num + '</text>';
const EAR = '<path d="M-20,8C-30,-34 24,-44 26,-8C27,12 8,14 8,30C6,44 -12,42 -14,30" fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M-4,2C-6,-16 12,-16 10,-2C8,8 0,8 0,16" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
const CARD = '<g data-s="card"><rect x="-430" y="-235" width="860" height="470" rx="28" fill="#fffdf8"/><path d="M-400,6H400" stroke="#e7dfd0" stroke-width="3"/>' +
  '<g transform="translate(-352,-134)">' + EAR + '<text y="74" font-size="25" text-anchor="middle" fill="' + INK + '" ' + FONT + '>hören</text></g><g transform="translate(-366,146) scale(1.05)">' + PENCIL + '<text x="14" y="44" font-size="24" text-anchor="middle" fill="' + INK + '" ' + FONT + '>schreiben</text></g>' +
  '<g font-size="84" text-anchor="middle" ' + FONT + '><text x="-188" y="-104" fill="' + TWO + '">zwei</text><text x="0" y="-104" fill="#b3ab9d">und</text><text x="222" y="-104" fill="' + FOUR + '">vierzig</text></g>' +
  '<path data-s="arrow2" d="M-188,-74C-170,10 120,-20 128,62M128,62l-17,-17M128,62l15,-19" fill="none" stroke="' + TWO + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path data-s="arrow4" d="M222,-74C208,10 -80,-20 -88,62M-88,62l-15,-19M-88,62l17,-17" fill="none" stroke="' + FOUR + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<rect x="-160" y="76" width="144" height="140" rx="18" fill="#e5f0fa"/><rect x="56" y="76" width="144" height="140" rx="18" fill="#fdeedd"/><g font-size="128" text-anchor="middle" ' + FONT + '><text x="-88" y="192" fill="' + FOUR + '">4</text><text x="128" y="192" fill="' + TWO + '">2</text></g>' +
  '<g data-s="first2"><rect x="-290" y="-186" width="204" height="112" rx="18" fill="none" stroke="' + TWO + '" stroke-width="7"/>' + badge(-290, -186, 1, TWO) + '</g><g data-s="first4"><rect x="-160" y="76" width="144" height="140" rx="18" fill="none" stroke="' + FOUR + '" stroke-width="7"/>' + badge(-160, 76, 1, FOUR) + '</g></g>';

/* ---- grandma, in a bubble ---- */

const OMA = { size: 1, hip: -76, skin: "#c99a74", blush: "#c9604a", hair: "#d9d4d2", style: "bun", glasses: true, fringe: false, coat: "#9a5fa8", dark: "#5f3470", lit: "#d2a2dc", trim: "#ffd9a0", trousers: "#4a3a5c", boots: "#3a2622", hand: "#c99a74", scarf: "#ffd9a0", hat: "#0000", hatDark: "#0000" };
const SHAPE = "M-146,-106H146Q170,-106 170,-84V78Q170,100 146,100H-146Q-170,100 -170,78V-84Q-170,-106 -146,-106Z";
const BUBBLE = '<g data-s="bubble"><path data-s="tail" d="M-164,-26L-226,-2L-164,18Z" fill="#fffdf8" stroke="#8a5f3d" stroke-width="5" stroke-linejoin="round"/><path d="' + SHAPE + '" fill="#f7dfc0" stroke="#8a5f3d" stroke-width="5"/><clipPath id="fvOma"><path d="' + SHAPE + '"/></clipPath><g clip-path="url(#fvOma)"><path d="M-170,-106V100H170V-106Z" fill="#f4d3ae"/><path d="M-150,-106V100M-110,-106V100M-70,-106V100M-30,-106V100M10,-106V100M50,-106V100M90,-106V100M130,-106V100" stroke="#e9bd91" stroke-width="9"/><rect x="58" y="-88" width="84" height="66" rx="4" fill="#8a5f3d"/><rect x="65" y="-81" width="70" height="52" fill="#a9cfe0"/><path d="M65,-29L88,-58L102,-42L114,-54L135,-29Z" fill="#6f9a63"/><path d="M-170,64H170V100H-170Z" fill="#a8683a"/><g data-s="cake" transform="translate(-118,70)"><ellipse rx="50" ry="8" fill="#fff"/><path d="M-38,-2V-30H38V-2Z" fill="#d9974a"/><path d="M-40,-30Q0,-46 40,-30Q38,-20 28,-22T8,-20T-14,-21T-40,-30Z" fill="#fff6e2"/><circle cx="-18" cy="-38" r="6" fill="#c8433a"/><circle cx="4" cy="-42" r="6" fill="#c8433a"/><circle cx="24" cy="-38" r="6" fill="#c8433a"/></g>' + toon("fvOma", OMA) + '<g data-s="omaPhone">' + MOBILE + '</g></g>' +
  '<g data-s="omaNr" transform="translate(0,112)"><rect x="-104" y="-30" width="208" height="60" rx="16" fill="#fffdf8" stroke="#8a5f3d" stroke-width="4"/><text y="16" font-size="44" text-anchor="middle" ' + FONT + ' fill="' + INK + '">00 <tspan fill="' + TWO + '">2</tspan><tspan fill="' + FOUR + '">4</tspan></text></g></g>';

const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + shop.PAINT + '</defs><g data-s="world">' + shop.ROOM + g("behind", "") + him.back + her.back + shop.BENCH + '<g transform="translate(1016,512)">' + HELMET + '</g>' + g("pad", PAD) +
      '<g transform="translate(632,512)">' + shop.PHONE + '</g>' + g("front", g("recv", shop.HANDSET) + him.armF) + g("slip", '<rect x="-40" y="-58" width="80" height="62" rx="4" fill="#fff6c8" stroke="#b39b4c" stroke-width="2"/><path d="M-40,-46V-54q0,-4 4,-4h72q4,0 4,4v8Z" fill="#c8433a"/><text y="-16" font-size="23" font-style="italic" text-anchor="middle" fill="' + INK + '" ' + FONT + '>00 <tspan fill="' + TWO + '">2</tspan><tspan fill="' + FOUR + '">4</tspan></text>') +
      g("mobile", BUZZ + MOBILE) + her.armF + g("pencil", PENCIL) + him.armN + her.armN + '<g transform="translate(632,512)">' + shop.RING + '</g>' + shop.GLOW + NOTE + BUBBLE + g("label", "") + '</g><rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + SWAP + CARD;
}

function marks(T) {
  const at = T.at, end = T.end;
  return { spin: at(1, 2) - .1, write: at(5) - .3, q: at(5, 9) + .25, two: at(7, 2) + .12, four: at(7, 2) + .78, dial: at(8, 4) - .1, lift: end(8) + .1, calls: end(8) + 1, pick: at(10) - .35, show: at(13, 1) - .15, swap: at(13, 4) - .15, jump: at(13, 10) - .1, card: at(14, 2) - .25, off: at(14, 14) - .25,
    hang: at(14, 14) - .2, dial2: at(14, 16), lift2: end(14) + .1, buzz: end(14) + 1.5, hush: at(15, 8), hang2: end(15) + .1, again: end(15) + 1.3, lift3: end(15) + 3.2, oma2: end(15) + 4.1 };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T), D = T.duration;
  return { beds: [["street", 0, D, .07]], cues: [["bell", .2, .12], ["squeak", m.spin + .1, .3], ["paper", at(4, 2) + .1, .25], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ["scratch", at(5, i) + .18, .2]), ["scratch", m.two, .3], ["scratch", m.four, .3],
    ["keys", m.dial + .25, .16], ["click", m.lift + .3, .3], ["dialtone", m.calls, .22], ["click", m.pick, .35], ["dot", at(12, 8), .2], ["paper", m.show + .1, .25], ["hop", m.jump + .05, .25], ["dot", m.jump + .6, .25], ["page", m.card, .2], ["dot", at(14, 5), .25], ["dot", at(14, 11), .25],
    ["click", m.hang + .55, .35], ["keys", m.dial2 + .2, .14], ["click", m.lift2 + .3, .3], ["phone", m.buzz, .3], ["phone", m.buzz + 1.5, .2], ["click", m.hang2 + .55, .35], ["oldphone", m.again, .3], ["click", m.lift3 + .3, .3], ["giggle", m.oma2 + .3, .14]] };
};

export function stage(svg, T, api) {
  const n = {}; svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { const p = clamp(x); return p * p * (3 - 2 * p); };
  dress(svg, "Jonas", { print: APRON }); dress(svg, "Lena", { top: COAT, print: SCARF });

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [24, 256], RESTF = [126, 240], TALK = [50, 118], TALKF = [200, 98], WRITE = [58, 226], KEYS = [172, 226], CRADLE = [222, 210], SWING = [178, 34], EAR = [82, -46], SLIP = [132, 146];
  const LR = [70, 256], LRF = [130, 238], PH = [176, 70], LOW = [146, 168];
  const lift = (up) => [[up, CRADLE, .3], [up + .35, SWING, .35], [up + .7, EAR, .35]], call = (down, up) => [[down, KEYS, .35], [down + 1.55, KEYS, 0], ...lift(up)], put = (w) => [[w, SWING, .3], [w + .3, CRADLE, .3], [w + .65, RESTF, .5]];
  const him = {
    x: track(400, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1, 2), 4, .4], [at(1, 8), 1, .4], [at(2), 4, .3], [at(2, 3), -2, .4], [at(2, 9), 3, .4], [at(3), 0, .4], [at(4), 4, .4], [m.write, 4, .4], [at(6), -3, .2], [at(6, 3), 3, .4], [at(6, 7), 2, .4], [at(7), 3, .3], [at(8), 1, .3], [m.dial, 8, .4], [m.lift + .35, 0, .6], [at(10), -6, .15], [at(10, 3), -2, .4], [at(11), 3, .3], [at(11, 4), -2, .3], [at(12), 0, .4], [at(13), 3, .3], [m.show, 5, .4], [at(14), -3, .2], [m.off, 4, .3], [m.hang, 8, .4], [m.lift2 + .35, 0, .6], [at(15), 2, .4], [m.hang2, 7, .4], [m.hang2 + .7, 0, .5], [m.again, -5, .15], [m.again + .6, 2, .4], [m.lift3, 8, .3], [m.lift3 + .4, 0, .6]]),
    tilt: track(0, [[at(1), 4, .3], [at(1, 3), -5, .3], [at(1, 7), 5, .3], [at(2), -6, .2], [at(2, 2), 5, .3], [at(2, 6), -4, .3], [at(2, 9), 4, .3], [at(2, 13), -3, .3], [at(3), 4, .3], [at(4), -5, .2], [at(4, 3), 6, .3], [at(4, 5), -5, .3], [m.write, 9, .4], [at(6), -8, .15], [at(6, 2), 5, .3], [at(6, 7), -5, .3], [at(6, 11), 7, .3], [at(7), 9, .3], [at(8), -5, .25], [at(8, 1), 5, .3], [m.dial, 9, .3], [m.lift + .4, 2, .4], [at(9), 4, .4], [at(10), -9, .12], [at(10, 3), -5, .4], [at(11), 4, .2], [at(11, 1), -6, .3], [at(11, 5), 3, .3], [at(11, 7), -6, .3], [at(12), 3, .4], [at(12, 6), -5, .4], [at(13), 5, .3], [m.show, 7, .3], [at(14), -7, .15], [m.off, 5, .3], [m.hang, 9, .3], [m.lift2 + .4, 2, .4], [at(15), 5, .3], [at(15, 7), -5, .3], [at(15, 12), 6, .4], [m.hang2, 9, .3], [m.hang2 + .7, 2, .4], [m.again, -8, .15], [m.again + .5, 8, .3], [m.lift3 + .5, 3, .4], [m.oma2, -6, .3], [m.oma2 + 1.2, 4, .5]]),
    turn: track(.75, []), lookX: track(.8, [[at(10), .9, .1], [at(11), .9, .3]]),
    lookY: track(0, [[at(1, 2), .6, .3], [at(1, 7), 0, .3], [at(4), .8, .3], [at(4, 4), 0, .3], [m.write, .9, .3], [at(6), 0, .2], [at(7), .9, .3], [at(8), .2, .3], [m.dial, 1, .3], [m.lift + .5, .1, .3], [at(10), -.2, .1], [at(13, 2), .7, .3], [at(13, 9), .2, .3], [at(14), .5, .2], [m.off, .1, .2], [m.hang, 1, .3], [m.lift2 + .5, .1, .3], [m.buzz, .5, .3], [at(15, 6), 0, .3], [m.hang2, 1, .3], [m.hang2 + .8, 0, .3], [m.again, 1, .15], [m.lift3 + .6, 0, .3]]),
    brow: track(.5, [[at(1, 4), 1.1, .3], [at(2), 1.2, .2], [at(2, 3), .3, .3], [at(2, 9), .9, .3], [at(4, 4), 1.2, .3], [m.write, .4, .3], [m.q, 1.7, .2], [at(6), 1.8, .15], [at(6, 7), 1.3, .3], [at(7), .7, .3], [at(8), 1.2, .2], [m.dial, .5, .3], [at(9), .9, .4], [at(10), 2, .1], [at(11), 1.9, .2], [at(11, 4), 1.3, .3], [at(12), 1, .3], [at(13), 1.5, .2], [at(14), 1.9, .15], [m.off, 1, .3], [m.buzz, 1.6, .2], [at(15, 7), 1.1, .3], [at(15, 12), 1.5, .3], [m.again, 2, .1], [m.lift3 + .5, 1.1, .4]]),
    frown: track(0, [[at(2, 3), -.3, .3], [m.write, .5, .3], [at(6), -.7, .2], [at(7), .4, .3], [at(8), 0, .2], [at(9), .2, .3], [at(10), -.5, .1], [at(11), -.3, .3], [at(13, 6), -.7, .3], [at(14), 0, .2], [at(15, 7), -.6, .3], [m.hang2, 0, .4]]),
    smile: track(.7, [[at(1, 3), .2, .3], [at(2), 1, .2], [at(2, 3), .3, .3], [at(2, 9), .9, .3], [m.write, .2, .3], [at(6), .2, .2], [at(6, 7), .6, .3], [at(7), .2, .3], [at(8), 1.1, .2], [at(9), .4, .4], [at(10), -.2, .1], [at(11), .1, .2], [at(12, 3), .5, .3], [at(13), .2, .3], [at(13, 8), -.1, .3], [at(14), .9, .2], [m.hang, .5, .3], [m.buzz, 1.2, .2], [at(15, 7), .4, .3], [at(15, 12), 1, .3], [m.again, .2, .1], [m.lift3 + .5, 1, .4], [m.oma2, 1.3, .3]]),
    eyes: track(.95, [[at(6), 1.1, .15], [at(6, 3), .95, .3], [at(10), 1.35, .1], [at(11), 1.15, .3], [at(12), .95, .4], [at(14), 1.25, .15], [m.off, .95, .3], [m.again, 1.3, .1], [m.lift3, .95, .3]]),
    handN: track(REST, [[at(2), TALK, .3], [at(2, 6), REST, .5], [at(2, 10), [44, 132], .3], [end(2), REST, .5], [at(4), WRITE, .5], [at(6), TALK, .2], [at(6, 6), [46, 130], .3], [end(6), WRITE, .4], [at(8) + .1, [56, 130], .3], [at(8, 3), REST, .5], [at(10), [34, 140], .2], [at(10, 5), REST, .5], [at(11, 4), TALK, .3], [end(11), REST, .5], [m.show, WRITE, .3], [m.show + .35, SLIP, .5], [end(13) + .2, SLIP, 0], [m.off, WRITE, .5], [m.off + .6, REST, .4], [at(15, 9), [44, 132], .4], [end(15), REST, .5], [m.again, [34, 140], .2], [m.again + .7, REST, .5]]),
    handF: track(RESTF, [[at(1, 7), TALKF, .4], [end(1), RESTF, .4], [at(2, 3), TALKF, .3], [at(2, 7), RESTF, .5], [at(6, 1), [196, 112], .3], [at(6, 5), RESTF, .5], ...call(m.dial, m.lift), ...put(m.hang).slice(0, 2), ...call(m.dial2, m.lift2), ...put(m.hang2), ...lift(m.lift3)])
  };
  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1), 4, .3], [m.spin, 6, .4], [at(1, 6), 1, .4], [at(2), 0, .4], [at(3), 5, .3], [at(3, 3), 1, .4], [at(4), 0, .3], [at(5), 0, .3], [at(5, 9), 2, .3], [at(6), 0, .4], [at(7), 1, .3], [at(7, 2), 3, .3], [at(8), 0, .4], [at(9), 2, .3], [at(10), -3, .2], [at(10, 4), 4, .4], [at(11, 2), 0, .4], [at(13), 6, .2], [m.show + .3, 9, .4], [m.swap, 3, .3], [at(14), 0, .4], [m.buzz, -3, .15], [at(15), 4, .3], [at(15, 6), 6, .3], [at(15, 11), 1, .4], [m.again, -2, .2], [m.again + .7, 3, .4]]),
    tilt: track(0, [[at(1), -6, .25], [at(1, 2), 6, .3], [at(1, 6), -5, .3], [at(2), 4, .4], [at(2, 9), -4, .4], [at(3), -7, .2], [at(3, 2), 5, .3], [at(4, 3), -4, .3], [at(5), 4, .3], [at(5, 4), -4, .3], [at(5, 7), 4, .3], [at(5, 9), -6, .3], [at(6, 3), 5, .4], [at(7), -7, .2], [at(7, 1), 4, .3], [at(7, 2), -5, .3], [at(8, 4), 6, .4], [at(9), -7, .2], [at(9, 1), 8, .3], [at(9, 4), -5, .3], [at(10), -8, .15], [at(10, 3), 7, .4], [at(11, 5), -5, .4], [at(12, 3), 6, .4], [at(13), -9, .15], [at(13, 1), 6, .3], [at(13, 4), -5, .3], [at(13, 9), 6, .3], [at(14, 2), 4, .4], [m.buzz, -8, .15], [at(15), 6, .2], [at(15, 3), -5, .3], [at(15, 7), 7, .3], [at(15, 10), -4, .3], [at(15, 15), 7, .4], [m.again, -7, .2], [m.again + .8, 7, .4], [m.oma2 + .5, -5, .5]]),
    turn: track(.75, []), lookX: track(.8, [[m.again, 1, .15]]),
    lookY: track(0, [[at(1, 1), .7, .3], [at(1, 6), 0, .3], [at(4), .5, .4], [at(5, 4), .6, .3], [at(6), 0, .3], [at(7), .4, .4], [at(8, 3), .6, .3], [at(9), .7, .2], [at(9, 4), .1, .3], [at(10), 0, .1], [at(13, 1), .5, .3], [at(13, 9), .1, .3], [m.hang, .6, .3], [m.buzz, .8, .1], [at(15, 6), 0, .3], [m.hang2, .5, .3], [m.again, 1, .2], [m.lift3 + .5, 0, .3]]),
    brow: track(.5, [[at(1), .9, .3], [at(1, 6), 1.3, .3], [at(3), 1.2, .2], [at(5), .8, .3], [at(6), 1.3, .3], [at(7), 1.1, .2], [at(8), .8, .3], [at(9), .1, .2], [at(9, 2), 1.5, .3], [at(10), 1.9, .12], [at(11), 1.4, .3], [at(13), 1.9, .12], [at(13, 4), .8, .3], [at(13, 9), 1.3, .3], [at(14), .9, .3], [m.buzz, 1.9, .1], [at(15, 6), .9, .3], [at(15, 13), 1.6, .3], [m.again, 1.9, .1], [m.again + .8, 1, .3]]),
    frown: track(0, [[at(1, 2), -.5, .3], [at(1, 6), -.2, .3], [at(3), 0, .2], [at(9), .5, .2], [at(10), 0, .1], [at(13), .3, .2], [at(13, 9), 0, .3]]),
    smile: track(.6, [[at(1, 2), 0, .3], [at(1, 6), .6, .3], [at(2), .8, .3], [at(3), 1.1, .2], [at(6), .7, .3], [at(7), 1, .2], [at(9), -.2, .2], [at(10), .1, .1], [at(10, 4), .9, .4], [at(11, 4), .3, .3], [at(12, 3), .9, .3], [at(13), 0, .15], [at(13, 4), .4, .3], [at(13, 9), .9, .3], [m.buzz, 1.2, .2], [at(15, 7), .8, .3], [at(15, 12), 1.3, .3], [m.again, .5, .15], [m.again + .8, 1.3, .3]]),
    eyes: track(.95, [[at(10), 1.3, .1], [at(10, 4), 1, .3], [at(13), 1.25, .12], [at(13, 4), .95, .3], [m.buzz, 1.3, .1], [at(15, 3), .95, .3], [at(15, 13), .8, .3], [m.again, 1.2, .1], [m.again + .8, .9, .3]]),
    handN: track(LR, [[at(1), TALK, .3], [at(1, 2), LR, .5], [at(1, 7), TALK, .3], [end(1), LR, .5], [at(3, 1), [58, 130], .3], [end(3), LR, .5], [at(5), TALK, .3], [at(5, 4), [66, 138], .3], [at(5, 7), TALK, .3], [end(5), LR, .5], [at(7), TALK, .2], [end(7), LR, .5], [at(9, 1), TALK, .3], [end(9), LR, .5], [at(13), [44, 112], .15], [at(13, 4), [56, 132], .3], [at(13, 9), TALK, .3], [end(13), LR, .5], [at(15, 6), TALK, .3], [end(15), LR, .5]]),
    handF: track(LRF, [[m.spin - .5, [156, 92], .4], [m.spin, [172, 112], .25], [m.spin + .35, TALKF, .4], [at(1, 7), LRF, .5], [at(3, 3), TALKF, .3], [end(3), LRF, .5], [at(7), [204, 88], .25], [end(7), LRF, .5], [at(8, 4), LOW, .5], [at(9) - .9, PH, .5], [at(10, 2), LOW, .5], [m.show, LOW, 0], [m.buzz, PH, .35], [at(15, 8), LOW, .5]])
  };

  const camera = track([640, 360, 1], [
    [.3, [700, 330, 1.12], 1.4], [m.spin - .2, [770, 330, 1.5], .6], [at(1, 6), [800, 270, 1.4], .8], [at(2) - .12, [440, 280, 1.4], 0], [at(2, 9), [540, 280, 1.25], 1.2], [at(3) - .12, [850, 270, 1.5], 0], [at(4) - .12, [440, 300, 1.45], 0], [m.write - .1, [640, 290, 1.24], .5],
    [at(6) - .12, [470, 250, 1.45], 0], [at(6, 6), [600, 260, 1.3], .7], [at(7) - .12, [690, 260, 1.3], 0], [m.two - .1, [690, 200, 1.75], .45], [at(8) - .1, [560, 230, 1.4], .5], [m.dial - .05, [545, 310, 1.42], .6], [m.lift + .2, [500, 270, 1.45], .7], [at(9) - 1, [900, 250, 1.6], 0], [m.pick - .05, [560, 240, 1.35], 0],
    [at(11) - .12, [470, 250, 1.5], 0], [at(12) - .12, [620, 240, 1.4], 0], [at(13) - .12, [850, 255, 1.55], 0], [m.show, [660, 300, 1.35], .5], [m.off, [520, 330, 1.45], 0], [m.dial2 + .2, [545, 310, 1.42], .6], [m.lift2 + .2, [560, 280, 1.3], .7], [m.buzz - .15, [800, 270, 1.5], 0], [at(15, 7), [790, 250, 1.4], .6], [at(15, 12), [640, 280, 1.2], .8],
    [m.hang2, [640, 300, 1.15], .6], [m.again - .1, [630, 400, 1.7], 0], [m.again + 1.1, [640, 290, 1.15], .7], [m.oma2 - .3, [640, 260, 1.22], .8]
  ]);
  const over = (a, b) => track(0, [[a, 1, .3], [b, 0, .25]]);
  const note = track(0, [[m.write, 1, .3], [m.dial - .1, 0, .25]]), bubble = track(0, [[m.pick + .05, 1, .25], [end(12) + .25, 0, .25], [m.oma2, 1, .3]]), omaNr = over(at(12, 6) - .1, T.duration), swap = over(m.swap, m.card), jump = track(0, [[m.jump, 1, .6]]), card = over(m.card, m.off);
  const spin = track(0, [[m.spin + .1, -1100, 5]]), spins = (t) => { const q = clamp((t - m.spin - .1) / 5); return -900 * (1 - Math.pow(1 - q, 2.4)); };
  const labels = [{ at: m.spin + .8, text: "das Fahrrad", x: 650, y: 478, up: false, until: 1.5 }, { at: at(4, 3) + .1, text: "der Stift", x: 520, y: 404, up: true, until: 1.2 }, { at: m.dial + .2, text: "das Telefon", x: 660, y: 436, up: true, until: 1.3 }, { at: at(9) - .7, text: "das Handy", x: 716, y: 212, up: true, until: 1.5 }];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), poseOma = toonPuppet(svg, "fvOma", OMA), alive = shop.alive(n, api.calm), armF = svg.querySelector('[data-s="front"] [data-f="Jonas"]');
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; }, between = (t, a, b) => t >= a && t < b;
  const put2 = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const zero = { lean: 0, tilt: 0, lookX: .7, lookY: 0, brow: .9, worry: 0, smile: 1, eyes: 1, y: 0 }, OMAS = Object.fromEntries(Object.entries({ ...zero }).map(([k, v]) => [k, track(v, { tilt: [[at(10), -8, .2], [at(10, 2), 6, .3], [at(10, 6), -6, .3], [at(12), 6, .3], [at(12, 2), -7, .3], [at(12, 5), 5, .3], [at(12, 8), -6, .3], [m.oma2, 5, 0], [m.oma2 + .8, -6, .5]], brow: [[at(10), 1.9, .2], [at(12), .7, .2], [at(12, 5), 1.5, .3]] }[k] || [])]));
  const calls = [[m.lift + .3, m.hang + .6], [m.lift2 + .3, m.hang2 + .6], [m.lift3 + .3, T.duration + 1]], behindNow = [[m.lift + .3, m.hang + .2], [m.lift2 + .3, m.hang2 + .2], [m.lift3 + .3, T.duration + 1]], any = (list, t) => list.some(([a, b]) => t >= a && t < b);
  let layer = "front";

  return function render(t) {
    const buzz = between(t, m.buzz, m.hush) ? 1 : 0, rings = between(t, m.again, m.lift3 + .2) && (t - m.again) % 1.9 < 1.5 ? 1 : 0;
    alive(t, { spin: spins(t), ring: rings });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t), writing = between(t, m.write + .3, m.q) || between(t, m.two - .1, m.four + .35), holds = between(t, m.show + .35, m.off + .4), pen = between(t, at(4) + .45, at(8, 3)), dials = between(t, m.dial + .2, m.lift) || between(t, m.dial2 + .2, m.lift2), onPhone = any(calls, t);
    if (writing && !api.calm) { a.handN = [a.handN[0] + Math.sin(t * 17) * 4 + ((t * .9) % 1) * 10, a.handN[1] + Math.sin(t * 23) * 2.500]; }
    if (dials && !api.calm) a.handF = [a.handF[0] + Math.sin(t * 9) * 4, a.handF[1] + Math.abs(Math.sin(t * 24)) * -6];
    a.gripN = pen || holds ? "hold" : "open"; a.gripF = dials ? "point" : onPhone ? "hold" : "open"; b.gripF = t >= at(8, 4) + .3 ? "hold" : "open"; b.gripN = between(t, at(13, 9), end(13)) ? "point" : "open";
    const want = any(behindNow, t) ? "behind" : "front"; if (want !== layer) { n[want].appendChild(n.recv); n[want].appendChild(armF); layer = want; }
    const ha = poseHim(a), hb = poseHer(b);

    /* the receiver: on its cradle, or in his hand, standing up when it reaches his ear */
    if (onPhone) { const up = clamp((450 - ha.F[1]) / 190); put2("recv", ha.F[0] + lerp(0, -2, up), ha.F[1] - lerp(6, 14, up), " rotate(" + f(up * (84 + a.tilt)) + ")"); } else put2("recv", 632, 446, rings ? " rotate(" + f(Math.sin(t * 60) * 2.500) + ")" : "");
    show("pad", !holds); put2("pad", 480, 506); show("slip", holds); if (holds) put2("slip", ha.N[0] + 42, ha.N[1] - 12, " rotate(" + f(-6 + Math.sin(t * 2) * 2) + ")");
    show("pencil", pen); if (pen) { const r = ha.N[2] * Math.PI / 180; put2("pencil", ha.N[0] + Math.cos(r) * 34 - 7, ha.N[1] + Math.sin(r) * 34 + 36); }
    show("mobile", b.gripF === "hold"); put2("mobile", hb.F[0] - 30 + buzz * Math.sin(t * 70) * 3, hb.F[1] - 18, " scale(-1,1) rotate(14)"); show("buzz", buzz);

    /* his note, growing as he listens */
    const fade = (key, v, px, py, size) => { show(key, v > .01); n[key].setAttribute("opacity", f(v)); put2(key, px, py, " scale(" + f(size * (.9 + .1 * v)) + ")"); };
    fade("note", note(t), 657, 186, .67);
    let px = DX[0], got = 0; DIGITS.forEach((_, i) => { const on = t >= at(5, i) + .18; show("d" + i, on); if (on) { px = DX[i]; got = i + 1; } });
    show("blank", between(t, m.q, m.two)); n.blank.setAttribute("opacity", f(between(t, at(6), m.two) ? .75 + .25 * Math.sin(t * 7) : 1)); show("e0", t >= m.two); show("e1", t >= m.four); if (t >= m.q) px = 168; if (t >= m.two) px = LAST[0]; if (t >= m.four) px = LAST[1];
    put2("pen", px + 18 + Math.sin(t * 21) * (writing ? 4 : 0), 24 + Math.sin(t * 27) * (writing ? 4 : 0));

    /* grandma */
    const bv = bubble(t); fade("bubble", bv, 668, 186, .84);
    if (bv > .01) { const p = api.life("Oma", OMAS, t), late = t >= m.oma2, h = poseOma({ ...p, x: 44, y: 302, dir: -1, hop: late ? Math.abs(Math.sin(t * 7)) * 6 : 0, near: [0, 90], far: [62, -18], hat: 0, scarf: 0, asleep: 1 }); put2("omaPhone", h.far[0] - 6, h.far[1] - 14, " scale(-1,1) rotate(10)"); }
    const nv = omaNr(t) * (t < m.oma2 ? 1 : 0); show("omaNr", nv > .01); n.omaNr.setAttribute("opacity", f(nv)); show("cake", true);

    /* laid over the picture */
    const sv = swap(t), cv = card(t), dv = Math.max(sv, cv); show("dim", dv > .01); n.dim.setAttribute("opacity", f(dv * .66)); fade("swap", sv, 640, 352, 1.3); fade("card", cv, 640, 360, 1.3);
    if (sv > .01) { const j = jump(t), up = Math.sin(j * Math.PI); put2("sw2", lerp(-52, 52, j), up * 16); put2("sw4", lerp(52, -52, j), -up * 84); show("wrong", j < .1); show("right", j > .95); }
    if (cv > .01) { show("first2", t >= at(14, 4) - .1); show("arrow2", t >= at(14, 6)); show("first4", t >= at(14, 10) - .1); show("arrow4", t >= at(14, 12)); }
    const l = dv > .3 ? null : labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
