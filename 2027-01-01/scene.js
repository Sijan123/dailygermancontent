/*
 * Ab morgen!
 *
 * Both wear the proof from the first second: sugar on his jacket, sugar on her nose. What saves them
 * is the note on the fridge: it was written after midnight, so "morgen" has not come yet.
 */

import { figure, puppet, dress } from "../engine/cast.js";
import { track, lerp } from "../engine/timeline.js";
import * as room from "../engine/places/kitchen.js";
import { dial, setHands } from "../engine/places/cinema.js";

export const gaps = { 1: 1.4, 2: .5, 3: .5, 4: .5, 5: .9, 6: .8, 7: .7, 8: 1, 9: .5, 10: .6, 11: .9, 12: .9, 13: .9, 14: .7, 15: 1.1 };
export const tail = 7;
export const extras = [];
export const words = [
  ["Neujahr", "New Year's Day"], ["der Berliner", "doughnut without a hole, filled with jam"], ["der Zettel", "note, slip of paper"], ["ab morgen", "from tomorrow"], ["gesünder leben", "to live more healthily"], ["heimlich", "secretly"], ["es schaffen (wir haben es geschafft)", "to manage it (we managed it)"],
  ["um mit dir zu frühstücken", "(in order) to have breakfast with you"], ["Frohes neues Jahr!", "Happy New Year!"], ["Was ist denn das da?", "What's that there?"]
];

/* ---- things ---- */

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const PAINT = '<radialGradient id="amBun" cx=".6" cy=".3" r=".85"><stop offset="0" stop-color="#e8a050"/><stop offset=".6" stop-color="#bd6e2c"/><stop offset="1" stop-color="#7f4218"/></radialGradient><linearGradient id="amBag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b08a58"/><stop offset=".55" stop-color="#e4c595"/><stop offset="1" stop-color="#b58f5d"/></linearGradient><linearGradient id="amBasket" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a860"/><stop offset="1" stop-color="#8f5f2c"/></linearGradient><radialGradient id="amApple" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="#f59a7c"/><stop offset=".5" stop-color="#cc3b35"/><stop offset="1" stop-color="#7f1d22"/></radialGradient><radialGradient id="amGreen" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="#e5ee9c"/><stop offset=".5" stop-color="#9dbb45"/><stop offset="1" stop-color="#587524"/></radialGradient><linearGradient id="amDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a58"/><stop offset="1" stop-color="#8f86b0"/></linearGradient>';
/* A Berliner, its middle at 0,0, 76 wide. `bite` takes a piece out on the left. */
const dust = (seed, count, rx, ry, cy) => { const r = random(seed); let o = ""; for (let i = 0; i < count; i++) { const a = r() * Math.PI * 2, q = Math.sqrt(r()); o += '<circle cx="' + (Math.cos(a) * rx * q).toFixed(1) + '" cy="' + (cy + Math.sin(a) * ry * q).toFixed(1) + '" r="' + (.8 + r() * 1.8).toFixed(1) + '"/>'; } return o; };
const BERLINER = '<path d="M-38,2C-40,-20 -20,-29 0,-29S40,-20 38,2C37,20 20,27 0,27S-37,20 -38,2Z" fill="url(#amBun)" stroke="#5e3012" stroke-width="2.200"/><path d="M-38,1Q0,15 38,1L37.500,9Q0,23 -37.500,9Z" fill="#f6d796"/><path d="M-34,-9C-31,-22 -16,-28 0,-28S31,-22 34,-9C26,-3 20,-11 11,-5S-6,-10 -14,-4S-27,-3 -34,-9Z" fill="#fff" opacity=".93"/><g fill="#fff">' + dust(7, 26, 31, 9, 1) + '</g>';
const BITTEN = '<clipPath id="amBitten"><path d="M50,-40H-24C-30,-28 -16,-24 -18,-14C-8,-12 -6,0 -15,5C-10,14 -18,22 -28,24L-20,40H50Z"/></clipPath><g clip-path="url(#amBitten)">' + BERLINER + '</g><path d="M-22,-24C-22,-20 -17,-20 -18,-14C-8,-12 -6,0 -15,5C-11,12 -15,19 -23,22" fill="none" stroke="#f9e3ae" stroke-width="6" stroke-linejoin="round"/><path d="M-14,-2q-9,3 -9,11" fill="none" stroke="#c2263a" stroke-width="7" stroke-linecap="round"/>';
/* A paper bag from the baker's; its base at 0,0, its open top at y -112. */
const BAG = '<ellipse cy="2" rx="50" ry="7" fill="url(#ktShadow)"/><path d="M-40,-112L-31,-104L-20,-113L-8,-105L4,-113L16,-105L28,-113L40,-106L45,-4Q45,0 40,0H-40Q-45,0 -45,-4Z" fill="url(#amBag)" stroke="#7d5c30" stroke-width="2.500" stroke-linejoin="round"/><path d="M-26,-98Q-33,-50 -28,-6M28,-98Q33,-54 30,-8" fill="none" stroke="#8f6c3c" stroke-width="2.500" opacity=".6"/><g transform="translate(0,-58)"><circle r="23" fill="#fffaf0" stroke="#8f4a1c" stroke-width="3"/><path d="M12,-10C2,-18 -14,-10 -11,0S10,4 7,10S-10,10 -12,6M-14,-2H2" fill="none" stroke="none"/><path d="M-13,5C-15,-7 -6,-12 0,-12S15,-7 13,5Q0,11 -13,5Z" fill="#c8823c"/><path d="M-6,-8L-3,0M2,-9L5,0" stroke="#fff3d6" stroke-width="3" stroke-linecap="round"/></g><text y="-16" font-size="17" text-anchor="middle" fill="#6b3a14" ' + FONT + '>Bäcker</text>';
const roll = (x, y, r) => '<g transform="translate(' + x + "," + y + ") rotate(" + r + ')"><path d="M-31,4C-34,-14 -16,-21 0,-21S34,-14 31,4C26,13 -26,13 -31,4Z" fill="#d6964c" stroke="#7a4518" stroke-width="2"/><path d="M-19,-11Q0,-4 19,-12" fill="none" stroke="#f9dfa8" stroke-width="5" stroke-linecap="round"/></g>';
const BASKET = '<ellipse cy="3" rx="72" ry="8" fill="url(#ktShadow)"/>' + roll(-30, -40, -12) + roll(30, -41, 10) + roll(0, -52, 3) + roll(-8, -34, 0) + '<path d="M-70,-36H70L56,0H-56Z" fill="url(#amBasket)" stroke="#6d4318" stroke-width="2.500" stroke-linejoin="round"/><path d="M-66,-25H66M-62,-13H62" stroke="#7a4b1d" stroke-width="3"/><path d="M-50,-35L-42,-1M-30,-35L-26,-1M-10,-35L-9,-1M10,-35L9,-1M30,-35L26,-1M50,-35L42,-1" stroke="#f0cd8c" stroke-width="3" opacity=".7"/>';
const CHEESE = '<ellipse cx="4" cy="3" rx="92" ry="8" fill="url(#ktShadow)"/><path d="M-88,-9H84L92,0H-80Z" fill="#b5793f" stroke="#6b431f" stroke-width="2"/><path d="M-58,-10V-40L34,-62V-10Z" fill="#f4c64a" stroke="#a87718" stroke-width="2.500" stroke-linejoin="round"/><path d="M-58,-40L34,-62L48,-50L-36,-34Z" fill="#fbe08e" stroke="#a87718" stroke-width="2"/><path d="M34,-62L48,-50V-10H34Z" fill="#dca52a"/><g fill="#cf9a22"><ellipse cx="-34" cy="-22" rx="8" ry="6"/><ellipse cx="2" cy="-32" rx="10" ry="8"/><ellipse cx="20" cy="-17" rx="6" ry="5"/></g>';
const apple = (x, y, k) => '<g transform="translate(' + x + "," + y + ')"><circle r="21" fill="url(#' + k + ')"/><path d="M0,-17Q2,-28 8,-30" fill="none" stroke="#5a3a1a" stroke-width="3.500" stroke-linecap="round"/></g>';
const APPLES = '<ellipse cy="3" rx="62" ry="8" fill="url(#ktShadow)"/>' + apple(-32, -46, "amGreen") + apple(33, -46, "amApple") + apple(0, -58, "amApple") + apple(-6, -40, "amGreen") + '<path d="M-64,-40H64Q58,-4 26,0H-26Q-58,-4 -64,-40Z" fill="#4f7a86" stroke="#274852" stroke-width="2.500"/><path d="M-60,-30Q0,-18 60,-30" fill="none" stroke="#dcecec" stroke-width="4"/>';
const MUG = (tone, dark) => '<ellipse cy="2" rx="28" ry="5" fill="url(#ktShadow)"/><path d="M22,-40Q44,-41 40,-22T18,-9" fill="none" stroke="' + dark + '" stroke-width="7"/><path d="M-24,-50H24L20,-2Q0,4 -20,-2Z" fill="' + tone + '" stroke="' + dark + '" stroke-width="2.500"/><ellipse cy="-50" rx="24" ry="5" fill="#4a2c18" stroke="' + dark + '" stroke-width="2.500"/><path d="M-15,-40L-12,-10" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>';
const STEAM = '<g data-s="steam" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".5"><path d="M578,462q-9,-11 0,-22t0,-22"/><path d="M724,462q-9,-11 0,-22t0,-22"/></g>';

/* What they wrote last night. 150 wide and 176 high, its middle at 0,0. */
const CUBE = '<path d="M-20,-8L0,-18L20,-8L0,2Z" fill="#fff"/><path d="M-20,-8L0,2V26L-20,15Z" fill="#dbe4ee"/><path d="M20,-8L0,2V26L20,15Z" fill="#c2cfde"/><path d="M-20,-8L0,-18L20,-8L0,2ZM-20,-8V15L0,26L20,15V-8M0,2V26" fill="none" stroke="#4b5a70" stroke-width="2.500" stroke-linejoin="round"/>';
const NO = '<path d="M-27,-24L27,32M27,-24L-27,32" stroke="#c9302f" stroke-width="7" stroke-linecap="round"/>';
const NOTE = '<rect x="-72" y="-84" width="152" height="178" rx="3" fill="#1d120a" opacity=".28"/><rect x="-76" y="-88" width="152" height="176" rx="3" fill="#fff6b8"/><path d="M-76,-52H76M-76,-24H76M-76,4H76M-76,60H76" stroke="#e6d88a" stroke-width="2"/><g font-style="italic" text-anchor="middle" fill="#25407a" ' + FONT + '><text y="-38" font-size="27">Ab morgen</text><text y="-9" font-size="25">kein Zucker!</text><text y="76" font-size="18">Lena + Jonas</text></g><g transform="translate(0,26) scale(.82)">' + CUBE + NO + '</g><circle cy="-80" r="9" fill="#c4553f"/><circle cx="3" cy="-83" r="3" fill="#fff" opacity=".7"/>';
/* Icing sugar where it should not be. */
const SUGAR = '<g fill="#fff"><path d="M-62,96C-54,82 -36,88 -30,98C-22,108 -38,122 -50,118C-62,116 -68,106 -62,96Z" opacity=".8"/><path d="M40,112C50,100 68,108 66,122C64,134 46,136 40,128C36,122 36,118 40,112Z" opacity=".75"/><path d="M-46,150C-38,142 -26,148 -28,158C-32,166 -48,164 -48,156Z" opacity=".65"/><g opacity=".95">' + dust(11, 60, 78, 62, 122) + '</g></g>';
const NOSE = '<g data-s="snout" fill="#fff"><path d="M2,6C0,14 4,20 11,20C19,20 23,14 20,8C17,2 15,0 11,0S4,1 2,6Z" opacity=".94"/><circle cx="-5" cy="17" r="2.600"/><circle cx="25" cy="18" r="2.200"/><circle cx="1" cy="24" r="1.800"/><circle cx="18" cy="25" r="2"/></g>';

/* ---- laid over the picture ---- */

const BUBBLE = '<path d="M-130,-84H130Q154,-84 154,-60V54Q154,78 130,78H-130Q-154,78 -154,54V-60Q-154,-84 -130,-84Z" fill="#fffdf8" stroke="#8a5f3d" stroke-width="4"/>';
const tailTo = (d) => '<path d="M' + d * 84 + ',76L' + d * 128 + ',116L' + d * 46 + ',76Z" fill="#fffdf8" stroke="#8a5f3d" stroke-width="4" stroke-linejoin="round"/><path d="M' + d * 87 + ',74H' + d * 43 + '" stroke="#fffdf8" stroke-width="8"/>';
const flake = (x, y, s) => '<path transform="translate(' + x + "," + y + ") scale(" + s + ')" d="M0,-16V16M-14,-8L14,8M14,-8L-14,8" stroke="#6fa6d2" stroke-width="4.500" stroke-linecap="round"/>';
const PAPERS = '<g data-s="papers">' + BUBBLE + tailTo(-1) + '<g transform="rotate(-5)"><rect x="-76" y="-60" width="152" height="116" rx="4" fill="#f2efe6" stroke="#4d5563" stroke-width="3"/><text y="-30" font-size="27" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>ZEITUNG</text><path d="M-64,-20H64" stroke="#1f2a3c" stroke-width="3"/><rect x="-62" y="-10" width="56" height="42" fill="#a9bdd0"/><path d="M6,-6H62M6,8H62M6,22H50M-62,44H62" stroke="#8d96a3" stroke-width="5"/></g>' + flake(-118, -44, 1) + flake(118, -32, .9) + flake(-120, 36, .8) + flake(120, 44, 1) + '<g data-s="none"><path d="M-84,-60L84,58M84,-60L-84,58" stroke="#c9302f" stroke-width="13" stroke-linecap="round"/></g></g>';
const EATEN = '<g data-s="eaten">' + BUBBLE + tailTo(-1) + '<g transform="translate(0,2) scale(1.9)">' + BITTEN.replace(/amBitten/g, "amBitten3") + '</g></g>';
const SNEAK = '<g data-s="sneak">' + BUBBLE + tailTo(1) + '<clipPath id="amSneak"><rect x="-142" y="-72" width="284" height="138" rx="14"/></clipPath><g clip-path="url(#amSneak)"><rect x="-142" y="-72" width="284" height="138" fill="url(#amDawn)"/><path d="M-96,-54a17,17 0 1 0 15,26a14,14 0 0 1 -15,-26Z" fill="#ffe7a0"/><g fill="#fff"><circle cx="-54" cy="-54" r="2"/><circle cx="-120" cy="-14" r="2"/><circle cx="-68" cy="-22" r="1.600"/></g><path d="M-142,52H142V70H-142Z" fill="#dfe8f4"/><rect x="-36" y="-38" width="150" height="92" fill="#a5543a"/><rect x="-46" y="-56" width="170" height="22" fill="#fbf0d8"/><text x="39" y="-39" font-size="19" text-anchor="middle" fill="#8f3a22" ' + FONT + '>BÄCKEREI</text><rect x="-26" y="-22" width="88" height="56" fill="#ffe9a8"/><g transform="translate(-4,14) scale(.5)">' + BERLINER + '</g><g transform="translate(38,14) scale(.5)">' + BERLINER + '</g><path d="M72,54V-22H104V54Z" fill="#5f2c1c"/></g>' +
  '<g data-s="walker"><ellipse cx="0" cy="54" rx="17" ry="3" fill="#8a9ab8"/><path d="M-8,26L-9,52M6,26L10,52" stroke="#30384d" stroke-width="9" stroke-linecap="round"/><path d="M-15,-6Q0,-18 14,-6L17,32H-18Z" fill="#96405a"/><circle cy="-22" r="14" fill="#c58d66"/><path d="M-15,-18C-18,-44 14,-46 14,-24C4,-26 -4,-28 -8,-22L-10,0Q-20,-2 -15,-18Z" fill="#2a1814"/><path d="M-4,4L18,14" stroke="#82374e" stroke-width="8" stroke-linecap="round"/></g></g>';
const NINE = '<g data-s="nine">' + BUBBLE + tailTo(-1) + '<g transform="translate(-90,-3) scale(.62)"><circle r="108" fill="#2f5d8a"/>' + dial("amClock") + '</g><text x="61" y="-8" font-size="31" text-anchor="middle" fill="#2f5d8a" ' + FONT + '>1. Januar</text><text x="61" y="34" font-size="34" text-anchor="middle" fill="#c4553f" ' + FONT + '>9 Uhr</text></g>';

/* Three days, and the line between yesterday and today. */
const day = (x, tone, name, date, sub) => '<g transform="translate(' + x + ',0)"><rect x="-128" y="-170" width="256" height="350" rx="20" fill="#fffdf8"/><path d="M-128,-106V-150Q-128,-170 -108,-170H108Q128,-170 128,-150V-106Z" fill="' + tone + '"/><text y="-127" font-size="33" text-anchor="middle" fill="#fff" ' + FONT + '>' + name + '</text><text y="-56" font-size="46" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + date + '</text>' + sub + '</g>';
const tag = (key, text, tone) => '<g data-s="' + key + '"><rect x="-74" y="-26" width="148" height="50" rx="14" fill="' + tone + '"/><text y="10" font-size="31" text-anchor="middle" fill="#fff" ' + FONT + '>' + text + '</text></g>';
const DAYS = '<g data-s="days">' + day(-276, "#77808f", "Donnerstag", "31.12.", "") + day(0, "#c4553f", "Freitag", "1.1.", '<g data-s="treat" transform="translate(62,118) scale(1.15)">' + BERLINER + '</g>') + day(276, "#2f5d8a", "Samstag", "2.1.", "") +
  '<g data-s="midnight"><path d="M-138,-196V206" stroke="#ffd45e" stroke-width="7" stroke-dasharray="4 15" stroke-linecap="round"/><g transform="translate(-138,-214)"><rect x="-62" y="-27" width="124" height="44" rx="12" fill="#ffd45e"/><text y="6" font-size="27" text-anchor="middle" fill="#3a2a10" ' + FONT + '>0:00 Uhr</text></g></g>' +
  '<g data-s="target"><g transform="scale(1.7)">' + CUBE + NO + '</g></g><g data-s="small"><g transform="scale(.62)">' + NOTE + '</g><g data-s="when" transform="translate(0,78)"><rect x="-62" y="-19" width="124" height="38" rx="10" fill="#1f2a3c"/><text y="9" font-size="26" text-anchor="middle" fill="#fff" ' + FONT + '>0:10 Uhr</text></g></g>' + tag("heute", "heute", "#c4553f") + tag("morgen", "morgen", "#1f2a3c") + '</g>';

const g = (key, what) => '<g data-s="' + key + '">' + what + '</g>';
export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + PAINT + '</defs><g data-s="world">' + room.ROOM + '<g transform="translate(642,246) rotate(-3)">' + NOTE + '</g>' + him.back + her.back + room.WORKTOP +
      '<g transform="translate(206,514)">' + APPLES + '</g><g transform="translate(318,520) scale(.86)">' + CHEESE + '</g><g transform="translate(651,508) scale(.84)">' + BASKET + '</g><g transform="translate(578,522) scale(.9)">' + MUG("#e9d9b0", "#8f7640") + '</g><g transform="translate(724,522) scale(-.9,.9)">' + MUG("#4f7a86", "#274852") + '</g>' + STEAM +
      him.armF + g("bag", BAG) + g("bunA", g("fullA", BERLINER) + g("biteA", BITTEN)) + g("bunB", g("fullB", BERLINER) + g("biteB", BITTEN.replace(/amBitten/g, "amBitten2"))) + her.armF + him.armN + her.armN + g("falling", '<circle r="2.400"/>'.repeat(16)).replace("<g ", '<g fill="#fff" ') + room.GLOW + PAPERS + EATEN + SNEAK + NINE + g("label", "") + '</g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + DAYS + '<rect data-s="cut" width="1280" height="720" fill="#141b28"/>';
}

function marks(T) {
  const at = T.at, end = T.end;
  return { brush: at(6, 1) - .1, wipe: at(11, 1) - .25, days: at(13, 10) - .15, slide: at(14, 3) - .1, today: at(14, 9) - .1, shift: at(14, 12) - .05, off: end(14) + .7, fetch: at(15, 5) - .1, down: at(15, 9) + .05, dip: at(15, 11) - .25, serve: end(15) + 1.1 };
}

export const sounds = (T) => {
  const at = T.at, end = T.end, m = marks(T);
  return { beds: [["hum", 0, T.duration, .06]],
    cues: [["clink", .5, .2], ["paper", at(4, 3), .25], ["fluff", m.brush + .1, .2], ["fluff", m.brush + .6, .16], ["page", at(6, 10), .2], ["punch", at(7, 8), .3], ["crunch", at(8, 5), .2], ["dot", at(10, 10), .2], ["fluff", m.wipe + .3, .16], ["ding", at(12, 5), .14], ["paper", at(13, 2), .2],
      ["page", m.days, .2], ["glide", m.slide, .22], ["dot", m.slide + .7, .25], ["dot", m.today, .22], ["page", m.shift, .2], ["dot", m.shift + .55, .3], ["paper", m.fetch + .5, .3], ["paper", m.down + .1, .28], ["paper", m.dip + .2, .25],
      ["fluff", m.serve + 1.05, .3], ["crunch", m.serve + 2.35, .25], ["crunch", m.serve + 2.5, .18], ["clink", m.serve + 5.2, .15]] };
};

export function stage(svg, T, api) {
  dress(svg, "Jonas", { print: SUGAR });
  svg.querySelector('[data-f="Lena"] [data-k="nose"]').insertAdjacentHTML("beforeend", NOSE);
  svg.querySelector('[data-f="Jonas"] [data-k="nose"]').insertAdjacentHTML("beforeend", NOSE.replace("snout", "snoutHim"));
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2), m = marks(T), clamp = (x) => Math.max(0, Math.min(1, x));

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [70, 256], RESTF = [130, 236], TALK = [56, 112], TALKF = [208, 96], KNOCK = [196, 92], MOUTHF = [110, -44], s0 = m.serve;
  const him = {
    x: track(400, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1), 2, .4], [at(2), 5, .3], [at(2, 3), 2, .4], [at(2, 8), -2, .4], [at(3), 0, .4], [at(4), -3, .3], [at(4, 4), 5, .5], [at(4, 9), 0, .5], [at(5, 8), -2, .3], [at(6), -5, .15], [m.brush, 2, .4], [at(6, 6), 4, .4], [at(7), 1, .3], [at(7, 8), -4, .3], [at(8), 3, .5], [at(8, 7), 6, .3], [at(9), 0, .4], [at(10), 3, .3], [at(10, 5), 7, .4], [at(11), 3, .4], [at(12), -2, .4], [at(12, 10), 4, .5], [at(13), 0, .4], [at(13, 4), 4, .4], [at(14), 2, .3], [at(14, 10), 6, .3], [at(15), 2, .4], [at(15, 11), 6, .4], [s0, 2, 0], [s0 + .8, 6, .35], [s0 + 1.4, 1, .5], [s0 + 2.1, 4, .3], [s0 + 3, -1, .5]]),
    tilt: track(0, [[at(1, 4), 5, .4], [at(2), -6, .2], [at(2, 3), 4, .3], [at(2, 6), -3, .3], [at(2, 9), 6, .3], [at(3, 2), 4, .3], [at(4), -5, .2], [at(4, 4), 5, .4], [at(4, 9), -3, .4], [at(5, 1), 6, .3], [at(5, 8), -6, .3], [at(6), -8, .15], [at(6, 1), 8, .3], [at(6, 5), -4, .3], [at(6, 10), 5, .3], [at(7, 2), -5, .3], [at(7, 8), 9, .4], [at(8), 10, .4], [at(8, 5), 3, .3], [at(8, 7), -7, .3], [at(9), 7, .4], [at(10), 5, .3], [at(10, 3), -4, .3], [at(10, 10), 8, .4], [at(11, 4), -4, .4], [at(12), 7, .5], [at(12, 9), -5, .4], [at(12, 13), 8, .4], [at(13), -5, .2], [at(13, 10), 7, .3], [at(14), -4, .3], [at(14, 5), 4, .3], [at(14, 9), -7, .2], [at(14, 12), 6, .3], [at(15), 4, .3], [at(15, 12), -6, .3], [s0, 5, 0], [s0 + 2.1, -7, .3], [s0 + 3, 6, .5], [s0 + 4.6, -4, .6]]),
    turn: track(.75, []), lookX: track(.8, [[at(5, 11), .2, .3], [at(6, 2), .8, .3], [at(8), .3, .3], [at(8, 5), .8, .3], [at(13, 4), 1, .3]]),
    lookY: track(0, [[at(2, 3), .8, .3], [at(2, 8), 0, .3], [at(4, 3), .2, .3], [at(5, 10), 1, .2], [at(6), 0, .2], [at(7, 9), .3, .3], [at(8), .9, .3], [at(8, 5), .1, .3], [at(9, 4), .5, .3], [at(10), 0, .3], [at(12), .5, .4], [at(12, 8), 0, .3], [at(13, 4), .1, .3], [at(15, 9), .7, .3], [s0, 0, 0], [s0 + 3.4, .2, .3]]),
    brow: track(.5, [[at(1), 1, .3], [at(2), 1.1, .3], [at(3), .6, .4], [at(4), 1.2, .3], [at(5, 1), 1.3, .2], [at(5, 8), 1.8, .2], [at(6), 1.9, .12], [at(6, 3), .8, .3], [at(6, 9), 1.3, .3], [at(7, 2), 1.7, .2], [at(8), .8, .4], [at(8, 7), 1.5, .2], [at(9, 4), .9, .3], [at(10, 3), 1, .3], [at(10, 10), 1.7, .3], [at(11, 1), 1.4, .3], [at(12), .6, .4], [at(13), 1.3, .2], [at(14), 1, .3], [at(14, 9), 1.9, .15], [at(15, 1), 1.1, .4], [at(15, 11), 1.7, .2], [s0, 1, 0]]),
    frown: track(0, [[at(5, 8), -.4, .3], [at(6, 3), 0, .3], [at(7, 2), -.5, .2], [at(8), -.8, .3], [at(8, 7), -.3, .3], [at(9, 4), -.8, .3], [at(10, 3), .2, .3], [at(11), 0, .3], [at(12), -.7, .4], [at(13), 0, .3]]),
    smile: track(.9, [[at(3), .8, .4], [at(5, 1), .4, .3], [at(5, 8), -.1, .3], [at(6, 3), .9, .3], [at(7), .5, .3], [at(7, 2), -.4, .2], [at(8), -.4, .3], [at(8, 7), .5, .3], [at(9), -.2, .3], [at(10, 3), .5, .3], [at(10, 10), 1, .3], [at(11, 4), .8, .3], [at(12), -.3, .4], [at(13), .1, .3], [at(14, 5), .5, .3], [at(14, 9), 1.1, .2], [at(15), 1.2, .3], [s0, 1.2, 0]]),
    eyes: track(.95, [[at(5, 9), 1.2, .2], [at(6), 1.3, .12], [at(6, 3), .95, .3], [at(7, 2), 1.25, .15], [at(8), .85, .3], [at(10, 10), 1.15, .3], [at(12), .9, .3], [at(14, 9), 1.3, .15], [at(15, 1), .95, .3], [at(15, 11), 1.25, .2], [s0, .95, 0], [s0 + 2.3, .2, .3], [s0 + 3.4, .95, .3]]),
    handN: track(REST, [[at(1, 1), TALK, .4], [end(1), REST, .5], [at(2, 8), [64, 138], .3], [end(2), REST, .5], [at(4, 9), TALK, .4], [end(4), REST, .5], [m.brush, [32, 112], .3], [m.brush + .35, [40, 162], .2], [m.brush + .6, [32, 114], .2], [m.brush + .85, [42, 164], .2], [m.brush + 1.15, REST, .5], [at(8, 1), [60, 130], .35], [at(8, 7), [52, 104], .3], [end(8) + .1, REST, .5], [at(10, 3), TALK, .3], [end(10), REST, .5], [at(12, 9), [54, 120], .4], [end(12), REST, .5], [at(14, 9), [50, 106], .25], [end(14), REST, .5], [s0, REST, 0]]),
    handF: track(RESTF, [[at(1, 4), RESTF, .4], [at(2, 2), [170, 168], .3], [at(2, 6), [206, 130], .3], [at(2, 10), RESTF, .5], [at(4, 3), [226, 46], .45], [at(4, 9), [212, 106], .4], [end(4), RESTF, .5], [at(6, 5), TALKF, .3], [at(6, 11), [214, 112], .3], [end(6) + .1, RESTF, .5], [at(8, 7), [204, 76], .3], [end(8) + .1, RESTF, .5], [at(10, 7), [228, 40], .4], [end(10) + .3, RESTF, .5], [at(12, 1), TALKF, .4], [at(12, 8), [214, 110], .4], [end(12), RESTF, .5], [at(14), TALKF, .3], [at(14, 9), [206, 76], .25], [end(14), RESTF, .5], [s0, [170, 110], 0], [s0 + .7, KNOCK, .35], [s0 + 1.2, [172, 100], .4], [s0 + 1.9, MOUTHF, .4], [s0 + 2.8, [176, 96], .5]])
  };
  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1), 5, .3], [at(1, 4), 0, .4], [at(1, 9), 4, .4], [at(2), 1, .4], [at(3), 4, .3], [at(3, 7), 0, .4], [at(4), 2, .4], [at(5), 0, .3], [at(5, 1), 7, .4], [at(5, 8), 9, .4], [at(6), 3, .4], [at(7), -3, .3], [at(7, 4), 5, .3], [at(8), 0, .4], [at(9), -5, .15], [at(9, 4), 4, .4], [at(10), 0, .4], [at(10, 10), -3, .3], [at(11), 4, .2], [at(11, 4), 2, .4], [at(11, 9), 6, .4], [at(12), 0, .5], [at(13), -4, .15], [at(13, 2), 5, .4], [at(14), 1, .4], [at(15), 5, .3], [m.fetch, -5, .4], [m.down, 3, .4], [s0, 2, 0], [s0 + .8, 6, .35], [s0 + 1.4, 1, .5], [s0 + 2.1, 4, .3], [s0 + 3, -1, .5]]),
    tilt: track(0, [[at(1), -5, .3], [at(1, 4), 6, .3], [at(1, 9), -4, .3], [at(2, 3), 5, .4], [at(3), -5, .2], [at(3, 3), 5, .4], [at(4, 4), 6, .4], [at(5), 5, .3], [at(5, 1), -7, .2], [at(5, 7), 8, .4], [at(6, 3), -6, .4], [at(6, 9), 7, .4], [at(7), -5, .3], [at(7, 4), 6, .3], [at(7, 8), -5, .3], [at(8, 5), 4, .3], [at(9), -8, .15], [at(9, 4), 6, .3], [at(9, 8), -5, .3], [at(10, 4), 5, .3], [at(10, 10), -6, .3], [at(11), -7, .15], [at(11, 2), 8, .3], [at(11, 7), -4, .3], [at(11, 10), 7, .3], [at(12), 8, .5], [at(13), -8, .12], [at(13, 2), 4, .3], [at(13, 10), -6, .3], [at(14, 5), 5, .4], [at(14, 12), -6, .3], [at(15), 6, .2], [at(15, 2), -4, .3], [m.fetch, 7, .3], [at(15, 11), -5, .3], [s0, 5, 0], [s0 + 2.1, -7, .3], [s0 + 3, 7, .5], [s0 + 4.9, -4, .6]]),
    turn: track(.75, [[m.fetch, .35, .3], [m.down, .75, .3]]), lookX: track(.8, [[at(4, 4), .9, .3], [at(13, 4), 1, .3], [m.fetch, -.6, .3], [m.down, .5, .3], [end(15) - .3, .8, .2]]),
    lookY: track(0, [[at(2, 3), .7, .3], [at(3), 0, .3], [at(4, 6), .1, .3], [at(5, 7), .7, .3], [at(6, 1), .8, .3], [at(6, 6), 0, .3], [at(11, 1), .6, .2], [at(11, 4), 0, .3], [at(12, 4), .6, .4], [at(13), 0, .2], [m.fetch, .6, .3], [at(15, 10), .8, .3], [end(15) - .3, 0, .2], [s0 + 3.4, .2, .3]]),
    brow: track(.5, [[at(1), 1.2, .3], [at(2), .8, .3], [at(3), 1, .3], [at(4), .6, .3], [at(5, 1), 1.4, .2], [at(5, 7), .5, .3], [at(6), .9, .3], [at(6, 11), 1.5, .2], [at(7), .7, .3], [at(7, 4), 1.2, .3], [at(8, 5), 1.7, .2], [at(9, 4), 1, .3], [at(10, 4), 1.2, .3], [at(10, 10), 1.8, .2], [at(11, 4), 1.1, .3], [at(12), .6, .5], [at(13), 1.8, .12], [at(13, 5), 1.1, .3], [at(14, 9), 1.7, .2], [at(15), 1.2, .3], [s0, 1, 0]]),
    frown: track(0, [[at(5, 4), .4, .3], [at(6, 6), .2, .3], [at(7), .5, .2], [at(8), 0, .3], [at(9, 4), .5, .3], [at(10, 3), 0, .3], [at(11), -.5, .2], [at(12), -.8, .4], [at(13), 0, .2]]),
    smile: track(1, [[at(1, 9), .8, .3], [at(3), 1, .3], [at(4), .8, .3], [at(5, 1), .2, .2], [at(5, 8), .1, .3], [at(6, 3), .4, .3], [at(7), .2, .3], [at(7, 4), .6, .3], [at(8, 5), 0, .2], [at(9, 4), -.3, .3], [at(10, 4), .1, .3], [at(10, 10), -.5, .2], [at(11, 4), .2, .3], [at(11, 10), .5, .3], [at(12), -.3, .4], [at(13), .2, .2], [at(14), .5, .3], [at(14, 9), 1, .2], [at(15), 1.2, .3], [s0, 1.2, 0]]),
    eyes: track(.95, [[at(5, 1), 1.15, .2], [at(5, 7), .8, .3], [at(6, 6), .8, .3], [at(7, 4), .95, .3], [at(8, 5), 1.3, .15], [at(9, 4), .95, .3], [at(10, 10), 1.3, .15], [at(11, 4), .95, .3], [at(13), 1.3, .12], [at(13, 3), 1, .3], [at(14, 9), 1.2, .2], [at(15, 2), .95, .3], [s0, .95, 0], [s0 + 2.3, .2, .3], [s0 + 3.4, .95, .3]]),
    handN: track(REST, [[at(1), TALK, .3], [at(1, 8), [66, 132], .3], [end(1), REST, .5], [at(3, 2), TALK, .3], [end(3), REST, .5], [at(5, 5), [142, 128], .4], [at(6) + .1, REST, .5], [at(7), [58, 116], .3], [end(7), REST, .5], [at(9), [48, 104], .15], [at(9, 4), [64, 126], .3], [end(9), REST, .5], [at(11, 4), TALK, .3], [end(11), REST, .5], [at(13), [50, 104], .15], [at(13, 2), [140, 74], .4], [at(13, 9), TALK, .4], [end(13), REST, .5], [at(15), TALK, .2], [m.fetch, [-64, 176], .5], [m.fetch + .55, [60, 158], .6], [m.down + .3, [44, 236], .4], [s0, [14, 262], 0]]),
    handF: track(RESTF, [[at(1), TALKF, .3], [end(1), RESTF, .5], [at(3, 7), [206, 100], .3], [end(3), RESTF, .5], [at(7, 4), TALKF, .3], [end(7), RESTF, .5], [at(9), [200, 84], .15], [at(9, 4), [212, 112], .3], [end(9), RESTF, .5], [m.wipe, [58, -44], .35], [m.wipe + .35, [68, -36], .15], [m.wipe + .5, [57, -46], .15], [m.wipe + .65, [68, -36], .15], [at(11, 4), [204, 96], .4], [end(11), RESTF, .5], [at(13), [200, 84], .15], [at(13, 3), RESTF, .5], [at(13, 10), [206, 92], .3], [end(13), RESTF, .5], [at(15), TALKF, .2], [m.fetch, RESTF, .5], [m.dip - .1, [112, 150], .35], [m.dip + .3, [100, 190], .25], [m.dip + .65, [168, 92], .45], [s0, [170, 110], 0], [s0 + .7, KNOCK, .35], [s0 + 1.2, [172, 100], .4], [s0 + 1.9, MOUTHF, .4], [s0 + 2.8, [176, 96], .5]])
  };

  const camera = track([640, 350, 1.05], [
    [at(1) - .6, [860, 300, 1.3], 1.3], [at(1, 9), [850, 260, 1.5], 1], [at(2) - .12, [440, 330, 1.35], 0], [at(2, 7), [420, 260, 1.55], .8], [at(3) - .12, [850, 260, 1.5], 0], [at(4) - .12, [440, 260, 1.5], 0], [at(4, 3), [636, 252, 2.9], .9], [at(4, 9) + .1, [470, 270, 1.45], .8],
    [at(5) - .12, [850, 260, 1.5], 0], [at(5, 7) - .1, [420, 290, 2], .8], [at(6) - .12, [420, 250, 1.6], 0], [at(6, 8), [470, 210, 1.42], .7], [at(7) - .1, [700, 230, 1.3], .6], [at(8) - .12, [430, 250, 1.7], 0], [at(8, 4), [470, 210, 1.42], .6], [at(9) - .12, [850, 260, 1.55], 0], [at(10) - .12, [430, 260, 1.5], 0], [at(10, 9), [850, 190, 2.1], .6],
    [at(11) - .1, [850, 220, 1.9], 0], [at(11, 7), [800, 210, 1.4], .8], [at(12) - .12, [460, 210, 1.4], 0], [at(12, 8), [640, 280, 1.15], 1], [at(13) - .12, [850, 260, 1.55], 0], [at(13, 4) - .1, [638, 250, 3], .7], [m.off - .1, [640, 290, 1.15], 0], [at(15) - .1, [850, 260, 1.5], 0], [m.fetch, [880, 320, 1.4], .5], [m.dip - .1, [770, 320, 1.35], .7],
    [s0, [640, 250, 1.35], 0], [s0 + .7, [640, 220, 1.7], .8], [s0 + 1.6, [640, 240, 1.35], .8], [s0 + 3.4, [640, 320, 1.08], 3]
  ]);
  const over = (a, b) => track(0, [[a, 1, .3], [b, 0, .25]]);
  const papers = over(at(6, 9), end(7) + .1), none = track(0, [[at(7, 8) - .05, 1, .25]]), eaten = over(at(8, 4), end(8) + .2), sneak = over(at(11, 9), end(11) + .25), nine = over(at(12, 3), at(12, 8)), days = over(m.days, m.off);
  const slide = track(0, [[m.slide, 1, .8]]), when = track(0, [[at(14, 3), 1, .3]]), heute = track(0, [[m.today, 1, .3]]), shift = track(0, [[m.shift, 1, .6]]), treat = track(0, [[end(14) - .15, 1, .35]]), cut = track(0, [[s0 - .3, 1, .28], [s0 + .02, 0, .5]]);
  const labels = [{ at: at(4, 4) + .25, text: "der Zettel", x: 642, y: 338, up: false, until: 1.3 }, { at: at(8, 5), text: "der Berliner", x: 640, y: 176, up: false, until: 1.5 }, { at: m.down + .35, text: "die Tüte", x: 812, y: 524, up: false, until: 1.4 }];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), alive = room.alive(n, api.calm);
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; }, between = (t, a, b) => t >= a && t < b;
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const flakes = [...n.falling.children], chew = (t) => between(t, s0 + 2.75, s0 + 4.2);
  setHands(n, "amClock", 540);

  return function render(t) {
    alive(t, {});
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t), late = t >= s0, carry = between(t, m.fetch + .5, m.down + .3), bun = t >= m.dip + .5;
    a.gripF = late ? "hold" : between(t, at(4, 3), at(4, 9)) || between(t, at(10, 7), end(10) + .3) ? "point" : "open"; a.gripN = "open";
    b.gripN = carry ? "hold" : between(t, at(5, 5), at(6) + .1) || between(t, at(13, 2), at(13, 9)) ? "point" : "open";
    b.gripF = between(t, m.dip + .1, m.dip + .5) ? "none" : bun ? "hold" : between(t, m.wipe, at(11, 4)) ? "hold" : "open";
    if (between(t, s0 + 2.15, s0 + 2.5)) { a.mouth = [.8, 0, .3]; b.mouth = [.8, 0, .3]; }
    if (chew(t)) { a.mouth = [.06 + .06 * Math.sin(t * 15), .3 * Math.sin(t * 15), .3]; b.mouth = [.06 + .06 * Math.sin(t * 14 + 1), .3 * Math.sin(t * 14 + 1), .3]; }
    const ha = poseHim(a), hb = poseHer(b);
    n.snout.setAttribute("opacity", late ? (t > s0 + 2.4 ? 1 : 0) : f(1 - .55 * clamp((t - m.wipe - .4) / .4))); show("snoutHim", late && t > s0 + 2.4);

    /* the bag from the baker's has been standing behind her all the time */
    const k = clamp((t - m.down - .1) / .3);
    if (carry) move("bag", lerp(hb.N[0], 812, k), Math.min(522, hb.N[1] + 118)); else move("bag", t < m.down ? 970 : 812, 522);
    show("bunB", bun); const mouthful = track(0, [[s0 + 1.9, 1, .4], [s0 + 2.8, 0, .4]])(t) * 70; if (bun) move("bunB", hb.F[0] - 26 + mouthful, hb.F[1] - 2, late ? " scale(.95)" : ""); show("bunA", late); if (late) move("bunA", ha.F[0] + 26 - mouthful, ha.F[1] - 2, " scale(-.95,.95)");
    const bitten = t > s0 + 2.5; ["A", "B"].forEach((q) => { show("full" + q, !bitten); show("bite" + q, bitten); n["bite" + q].setAttribute("transform", "scale(-1,1)"); });

    /* sugar in the air: when he brushes his jacket, and when they say cheers */
    const from = t < s0 ? m.brush + .2 : s0 + 1.05, age = t - from, air = age > 0 && age < 1.7 && !api.calm; show("falling", air);
    if (air) flakes.forEach((e, i) => { const q = age - i * .03, side = i % 2 ? 1 : -1, px = t < s0 ? 420 + (i * 37 % 60) - 20 + q * 14 * side : 642 + side * q * (14 + i * 5 % 46), py = t < s0 ? 330 + (i * 23 % 70) + q * q * 90 : 312 + (i * 13 % 24) - q * 30 + q * q * 70; e.setAttribute("transform", "translate(" + f(px) + "," + f(py) + ")"); e.setAttribute("opacity", f(q < 0 ? 0 : 1 - clamp(q / 1.3))); });
    const st = (t * .45) % 1; n.steam.setAttribute("transform", "translate(0," + f(-st * 12) + ")"); n.steam.setAttribute("opacity", f(.5 * Math.sin(st * Math.PI)));

    /* laid over the picture */
    const fade = (key, v, px, py, size) => { show(key, v > .01); n[key].setAttribute("opacity", f(v)); move(key, px, py, " scale(" + f(size * (.88 + .12 * v)) + ")"); };
    fade("papers", papers(t), 640, 112, .78); const no = none(t); show("none", no > .01); n.none.setAttribute("opacity", f(no));
    fade("eaten", eaten(t), 640, 122, .74); fade("sneak", sneak(t), 640, 122, .84); move("walker", lerp(-118, -62, clamp((t - at(11, 9)) / 2)), Math.abs(Math.sin(t * 9)) * -3); fade("nine", nine(t), 640, 122, .84);
    const dv = days(t); show("dim", dv > .01); n.dim.setAttribute("opacity", f(dv * .66)); fade("days", dv, 640, 362, 1.4);
    if (dv > .01) {
      const sl = slide(t), sh = shift(t), nx = lerp(-276, -62, sl); move("small", nx, 40 - Math.sin(sl * Math.PI) * 26); n.when.setAttribute("opacity", f(when(t)));
      const tx = lerp(0, 276, sh), ty = 46 - Math.sin(sh * Math.PI) * 60; move("target", lerp(62, 276, sh), ty - 6);
      move("morgen", tx, 212); const hv = heute(t); show("heute", hv > .01); n.heute.setAttribute("opacity", f(hv)); move("heute", 0, 212); n.heute.style.display = hv > .01 && sh > .25 ? "" : "none";
      const tr = treat(t); show("treat", tr > .01); n.treat.setAttribute("opacity", f(tr));
    }
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));
    const l = dv > .3 ? null : labels.find((q) => between(t, q.at, q.at + q.until)); n.label.innerHTML = l ? api.label(l, t - l.at, z, l.until) : "";
  };
}
