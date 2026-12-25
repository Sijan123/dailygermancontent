/*
 * Das ist für später!
 *
 * One sentence, two meanings: Jonas hears "a present", Lena means "our dessert".
 * The parcel is wet from the moment it is on the table; he only wonders in line 9.
 */

import { figure, puppet } from "../engine/cast.js";
import { track } from "../engine/timeline.js";
import * as room from "../engine/places/livingroom.js";

export const gaps = { 1: 1.3, 2: .6, 3: .4, 4: .5, 5: .4, 6: .9, 7: .3, 8: .5, 9: .4, 10: .45, 11: .9, 12: .4, 13: 1.9, 14: 1.3, 15: .6 };
export const tail = 6;
export const extras = [];
export const words = [
  ["das Geschenk", "present"], ["auspacken, aufmachen", "to unwrap, to open"], ["schon", "already"], ["noch nicht", "not yet"], ["kein Eis mehr", "not ice cream any more"],
  ["der erste Weihnachtstag", "Christmas Day"], ["der Nachtisch", "dessert"], ["das Kühlfach", "freezer compartment"], ["Lass mich mal probieren!", "Let me try some!"]
];

/* ---- things ---- */

const PAINT =
  '<linearGradient id="spPaper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f5f59"/><stop offset=".6" stop-color="#5b9a8c"/><stop offset="1" stop-color="#40776c"/></linearGradient>' +
  '<linearGradient id="spWet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17332f" stop-opacity="0"/><stop offset="1" stop-color="#17332f" stop-opacity=".7"/></linearGradient>' +
  '<linearGradient id="spTub" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c9d4"/><stop offset=".55" stop-color="#fbfdff"/><stop offset="1" stop-color="#c9d6de"/></linearGradient>' +
  '<linearGradient id="spIce" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9cf86"/><stop offset=".6" stop-color="#fdf0bf"/><stop offset="1" stop-color="#eed692"/></linearGradient>' +
  '<linearGradient id="spCrust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a85c"/><stop offset="1" stop-color="#a5682f"/></linearGradient>';

/* The parcel stands on 0,0. */
const star = (x, y) => '<path d="M' + x + "," + (y - 6) + "V" + (y + 6) + "M" + (x - 5) + "," + (y - 3) + "L" + (x + 5) + "," + (y + 3) + "M" + (x + 5) + "," + (y - 3) + "L" + (x - 5) + "," + (y + 3) + '" stroke="#e8f0dc" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>';
const PARCEL = '<path d="M-64,-88H64V-4Q64,0 60,0H-60Q-64,0 -64,-4Z" fill="url(#spPaper)"/><path d="M-64,-88L-54,-98H54L64,-88Z" fill="#7bb5a6"/>' + [[-46, -68], [-28, -30], [-48, -16], [30, -62], [46, -28], [26, -14]].map((p) => star(...p)).join("") +
  '<path d="M-64,-34C-50,-44 -40,-26 -22,-36S14,-44 28,-32S54,-42 64,-34V-4Q64,0 60,0H-60Q-64,0 -64,-4Z" fill="url(#spWet)"/>';
const RIBBON = '<path d="M-8,-98H8V0H-8Z" fill="#c23a3a"/><path d="M-5,-97V-1" stroke="#ee8a7c" stroke-width="2"/><path d="M0,-98C-18,-132 -52,-130 -50,-112C-48,-98 -20,-95 0,-98C20,-95 48,-98 50,-112C52,-130 18,-132 0,-98Z" fill="#c9403d" stroke="#7a1c22" stroke-width="2" stroke-linejoin="round"/><path d="M-6,-101C-22,-116 -38,-118 -42,-111M6,-101C22,-116 38,-118 42,-111" fill="none" stroke="#f6a598" stroke-width="3" stroke-linecap="round"/><circle cy="-99" r="8" fill="#e0605a" stroke="#7a1c22" stroke-width="1.5"/>';
const SHEETS = '<path d="M-84,4L-70,-16L-40,-8L-10,-18L24,-9L62,-18L84,2Q0,14 -84,4Z" fill="url(#spPaper)"/><path d="M-70,-16L-52,4M-10,-18L-4,6M62,-18L50,5" stroke="#1f4742" stroke-width="2" opacity=".6"/><path d="M-84,4L-70,-16L-40,-8L-10,-18L24,-9L62,-18L84,2" fill="none" stroke="#a5d0c3" stroke-width="2"/>';
const TUB = '<path d="M-58,-84H58L50,-6Q0,8 -50,-6Z" fill="url(#spTub)"/><path d="M-56,-62H56L52,-24Q0,-12 -52,-24Z" fill="#f3cf6a"/><text y="-34" font-size="20" font-weight="700" text-anchor="middle" fill="#5a3a1a" font-family="IBM Plex Sans,sans-serif">Vanilleeis</text>';
const MELT = '<ellipse cy="-84" rx="60" ry="14" fill="#dfe8ee"/><ellipse cy="-83" rx="54" ry="11" fill="#c9a955"/><ellipse cy="-81" rx="52" ry="9" fill="url(#spIce)"/><ellipse cx="16" cy="-82" rx="17" ry="4.500" fill="#fff8dd"/><path d="M-60,-84A60,14 0 0 0 60,-84" fill="none" stroke="#fbfdff" stroke-width="4"/>';
const LID = '<path d="M-62,-6Q0,-18 62,-6V6Q0,18 -62,6Z" fill="#5f97b8"/><ellipse cy="-6" rx="62" ry="13" fill="#86b8d3"/><ellipse cy="-7" rx="48" ry="9" fill="none" stroke="#c4e0ee" stroke-width="2.500"/>';
const SPOON = '<path d="M0,0L34,-9" stroke="#8d949c" stroke-width="5" stroke-linecap="round"/><path d="M0,-1L34,-10" stroke="#e6eaee" stroke-width="2" stroke-linecap="round"/><ellipse cx="46" cy="-12" rx="14" ry="7" transform="rotate(-14 46 -12)" fill="#b9c0c8" stroke="#7a828b" stroke-width="1.6"/><ellipse data-s="spoonful" cx="46" cy="-14" rx="11" ry="5" transform="rotate(-14 46 -14)" fill="#fbe9a8"/>';
const CAKE = '<ellipse cy="4" rx="80" ry="9" fill="url(#lrShadow)"/><path d="M-22,-10L-30,2H30L22,-10Z" fill="#d9e2e6"/><ellipse cy="-14" rx="82" ry="11" fill="#f4f7f8"/><ellipse cy="-14" rx="82" ry="11" fill="none" stroke="#a9b7be" stroke-width="2"/><path d="M-66,-44V-18Q0,-4 66,-18V-44Z" fill="url(#spCrust)"/><ellipse cy="-46" rx="66" ry="15" fill="#efc574"/><ellipse cy="-46" rx="66" ry="15" fill="none" stroke="#b97a38" stroke-width="5"/>' +
  [-40, -20, 0, 20, 40].map((x) => '<path d="M' + (x - 9) + "," + -44 + "Q" + x + ",-60 " + (x + 9) + ',-44Z" fill="#f8dc93" stroke="#cf9040" stroke-width="1.8"/>').join("") + '<path d="M66,-44L20,-46L58,-34V-19L66,-20Z" fill="#7a4a22" opacity=".45"/>';
const SLICE = '<ellipse cx="4" cy="1" rx="34" ry="6" fill="#fbe9a8"/><path d="M-26,-24L24,-28L30,-4L-22,0Z" fill="url(#spCrust)"/><path d="M-22,-20L26,-24L28,-13L-21,-9Z" fill="#f8dc93"/><path d="M-26,-24L4,-38L24,-28Z" fill="#efc574" stroke="#b97a38" stroke-width="1.6" stroke-linejoin="round"/><path d="M-20,-26L4,-40L26,-30C30,-22 24,-18 21,-22C18,-12 12,-14 10,-22C6,-8 -2,-10 -2,-21C-8,-16 -12,-18 -12,-24Z" fill="#fdf0bf" stroke="#dfc27a" stroke-width="1.4"/>';
const PINE = '<path d="M0,-150L-34,-96H-18L-52,-48H-28L-66,8H66L28,-48H52L18,-96H34Z" fill="#37603c" stroke="#1c3826" stroke-width="3" stroke-linejoin="round"/><path d="M-9,8H9V30H-9Z" fill="#6d4627"/><g fill="#d9a441"><circle cx="-24" cy="-46" r="6"/><circle cx="20" cy="-84" r="6"/><circle cx="30" cy="-10" r="7"/></g><g fill="#c8403d"><circle cx="-34" cy="-6" r="7"/><circle cx="4" cy="-30" r="6"/><circle cx="-8" cy="-92" r="5"/></g><path d="M0,-168L5,-155L18,-154L8,-146L12,-133L0,-141L-12,-133L-8,-146L-18,-154L-5,-155Z" fill="#f6cf57"/>';
const HEATER = '<g fill="#f3efe6" stroke="#a49a87" stroke-width="2.500">' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (i * 21) + '" y="-74" width="18" height="78" rx="8"/>').join("") + '</g><path d="M6,8V16M97,8V16" stroke="#a49a87" stroke-width="6"/><g fill="none" stroke="#e0733c" stroke-width="5" stroke-linecap="round"><path d="M16,-86q-8,-9 0,-18t0,-18"/><path d="M50,-86q-8,-9 0,-18t0,-18"/><path d="M84,-86q-8,-9 0,-18t0,-18"/></g>';

/* ---- laid over the picture ---- */

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
/* Where it stood: under the tree, next to the heating. */
const THOUGHT = '<g data-s="thought"><g fill="#fffdf8"><circle cx="-196" cy="128" r="9"/><circle cx="-172" cy="106" r="15"/><path d="M-150,84C-206,70 -206,2 -164,-12C-190,-72 -128,-122 -78,-102C-50,-142 34,-146 60,-110C110,-140 180,-104 168,-56C218,-38 212,44 164,58C150,104 84,112 56,96C10,118 -40,114 -66,98C-96,112 -134,106 -150,84Z"/></g>' +
  '<g transform="translate(-66,48) scale(.92)">' + PINE + '</g><g transform="translate(18,82) scale(.62)">' + PARCEL + RIBBON + '</g><g transform="translate(72,68) scale(.86)">' + HEATER + '</g></g>';
/* What she said this morning. */
const QUOTE = '<g data-s="quote"><path d="M-190,-46H190Q214,-46 214,-22V26Q214,50 190,50H128L150,92L84,50H-190Q-214,50 -214,26V-22Q-214,-46 -190,-46Z" fill="#fffdf8" stroke="#a8455f" stroke-width="4"/><text y="15" font-size="37" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>Das ist für später!</text></g>';
/* The same sentence, understood twice. */
const half = (x, tone, who, means, what) => '<g transform="translate(' + x + ',46)"><rect x="-190" y="-150" width="380" height="330" rx="22" fill="#fffdf8"/><path d="M-190,-98V-128Q-190,-150 -168,-150H168Q190,-150 190,-128V-98Z" fill="' + tone + '"/><text y="-113" font-size="28" text-anchor="middle" fill="#fff" ' + FONT + '>' + who + '</text>' + what + '<text y="160" font-size="32" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + means + '</text></g>';
const FREEZER = '<rect x="-128" y="-84" width="256" height="196" rx="14" fill="#c4d3dc"/><rect x="-114" y="-70" width="228" height="168" rx="8" fill="#e6f3fa"/><path d="M-114,-70H114V-56C100,-44 90,-58 78,-52S50,-38 40,-54S-6,-42 -20,-54S-60,-40 -72,-54S-104,-44 -114,-54Z" fill="#fff"/><path d="M-114,82H114V98H-114Z" fill="#b4c9d6"/><g stroke="#8fbad2" stroke-width="3.500" stroke-linecap="round">' + [[-84, -14], [86, -10], [-88, 48]].map(([x, y]) => '<path d="M' + x + "," + (y - 11) + "V" + (y + 11) + "M" + (x - 10) + "," + (y - 6) + "L" + (x + 10) + "," + (y + 6) + "M" + (x + 10) + "," + (y - 6) + "L" + (x - 10) + "," + (y + 6) + '"/>').join("") + '</g><g transform="translate(0,82) scale(1.1)">' + TUB + '<g transform="translate(0,-86)">' + LID + '</g></g>';
const MEANT = '<g data-s="meant"><g data-s="saying"><rect x="-234" y="-196" width="468" height="72" rx="18" fill="#1f2a3c" stroke="#fffdf8" stroke-width="4"/><text y="-147" font-size="38" text-anchor="middle" fill="#fff" ' + FONT + '>Das ist für später!</text></g>' +
  '<g data-s="meantHim">' + half(-206, "#2f5d8a", "Jonas denkt", "ein Geschenk", '<g transform="translate(-62,80)  scale(1.02)">' + PINE + '</g><g transform="translate(56,108) scale(1.1)">' + PARCEL + RIBBON + '</g>') + '</g>' +
  '<g data-s="meantHer">' + half(206, "#a8455f", "Lena meint", "der Nachtisch", FREEZER) + '</g></g>';
const DREAM = '<g data-s="dream"><g fill="#fffdf8"><circle cx="150" cy="104" r="9"/><circle cx="126" cy="84" r="15"/><path d="M96,64C140,48 134,-6 96,-14C104,-66 44,-90 8,-72C-26,-98 -92,-72 -82,-24C-122,-12 -118,46 -76,52C-48,82 60,84 96,64Z"/></g><g transform="translate(0,44) scale(.92)">' + CAKE + '</g></g>';
const STEAM = '<g data-s="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M-28,0q-10,-12 0,-24t0,-24"/><path d="M0,-4q-10,-12 0,-24t0,-24"/><path d="M28,0q-10,-12 0,-24t0,-24"/></g>';

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + PAINT + '</defs><g data-s="world">' + room.VIEW + room.ROOM + room.chair(262, 1) + room.chair(1018, -1) + him.back + her.back + room.chairFront(262, 1) + room.chairFront(1018, -1) +
      '<g data-s="rising">' + PARCEL + RIBBON + '</g>' + room.LAID +
      '<g data-s="stain"><ellipse cx="628" cy="593" rx="88" ry="10" fill="#b99f63" opacity=".55"/><path d="M590,598q-4,30 2,44q8,-12 2,-44ZM650,598q-5,44 1,64q9,-16 4,-64Z" fill="#b99f63" opacity=".5"/></g>' +
      '<g data-s="lidDown" transform="translate(556,576) rotate(3) scale(.72)">' + LID + '</g>' + him.armF + her.armF +
      '<g data-s="served"><g transform="translate(628,588)">' + CAKE + '</g><g transform="translate(508,582)">' + SLICE + '</g><g transform="translate(780,582) scale(-1,1)">' + SLICE + '</g></g>' +
      '<g data-s="open" transform="translate(628,592)">' + SHEETS + '<g transform="translate(0,-4)">' + TUB + '<g data-s="melt">' + MELT + '</g></g></g>' +
      '<g data-s="parcel">' + PARCEL + '<g data-s="ribbon">' + RIBBON + '</g></g>' + STEAM + '<g data-s="drops" fill="#f3e2a6" stroke="#b99f63" stroke-width="1.5"><path d="M0,0C-6,9 -4,15 0,15S6,9 0,0Z"/><path d="M0,0C-6,9 -4,15 0,15S6,9 0,0Z"/></g>' +
      '<g data-s="lid">' + LID + '</g><g data-s="spoon">' + SPOON + '</g>' + him.armN + her.armN + THOUGHT + QUOTE + DREAM + room.GLOW + '<g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + MEANT + '<rect data-s="cut" width="1280" height="720" fill="#141b28"/>';
}

/** Small sounds only: what the hands do, and a drip that nobody notices. */
export const sounds = (T) => {
  const at = T.at, end = T.end;
  return { beds: [["fire", 0, T.duration, .07]],
    cues: [["paper", at(5, 8), .3], ["paper", at(5, 11) + .2, .3], ["drip", at(6, 2), .35], ["drip", at(6, 9), .3], ["drip", at(8, 3), .35], ["drip", at(9, 7) - .1, .5], ["drip", at(9, 10), .5], ["paper", at(12, 3) + .1, .35], ["paper", end(12) + .3, .45], ["paper", end(12) + .8, .4], ["dot", at(13, 5) + .1, .2],
      ["clink", at(14) - .55, .35], ["clink", at(14, 1) + .1, .4], ["page", end(15) + .4, .2], ["clink", end(15) + 1.6, .3], ["clink", end(15) + 3.2, .25]] };
};

/** Everything cued. `T` is the timeline; the result draws the scene at time t. */
export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [34, 218], RESTF = [112, 212];
  const reach = at(5, 3), up = at(5, 8) - .1, down = at(5, 11), set = down + .55;
  const untie = at(12, 3) + .1, unwrap = end(12) + .35, bare = unwrap + .8;
  const lift = at(13, 5) + .1, aside = end(13) + .2, away = aside + .55;
  const spoon = at(14) - .5, dip = at(14, 1), taste = at(14, 2) + .1, swallow = at(14, 4) - .15, putBack = at(14, 8);
  const serve = end(15) + .75;

  const him = {
    x: track(380, []), y: track(345, []), sit: track(1, []),
    lean: track(0, [[at(1) - .1, 6, .4], [at(1, 3), 3, .3], [at(1, 7), 8, .4], [at(2), 2, .5], [at(3), -3, .25], [at(3, 5), 2, .5], [at(4), 0, .5], [reach, 8, .4], [up, 0, .5], [down, 10, .5], [set + .1, 2, .5], [at(6), 0, .4], [at(7), 6, .2], [at(7, 6), 8, .3], [at(8), 0, .4], [at(9), -2, .3], [at(9, 7), 9, .5], [at(10), 0, .3], [at(10, 5), -4, .4], [at(11), 3, .3], [at(11, 7), 8, .3], [at(12), 4, .3], [untie, 9, .4], [bare, 6, .4], [at(13, 1), 9, .3], [lift, 7, .4], [aside, 4, .5], [at(14, 2), 3, .4], [at(14, 8), 1, .4], [at(15), 5, .3], [at(15, 2), -2, .4], [serve, 3, 0]]),
    tilt: track(0, [[at(1), -4, .3], [at(1, 3), 5, .4], [at(2), 0, .4], [at(2, 5), 7, .4], [at(3), -6, .2], [at(3, 5), 5, .4], [at(4), 0, .4], [at(5), -5, .3], [reach, 8, .4], [up, 0, .4], [at(5, 11), 6, .3], [at(6, 2), 9, .4], [at(7), -5, .15], [at(7, 6), 6, .3], [at(7, 11), -4, .3], [at(8), 0, .3], [at(9), -7, .3], [at(9, 4), 4, .3], [at(9, 7), 11, .4], [at(10), 0, .2], [at(10, 6), -6, .3], [at(11), -7, .15], [at(11, 4), 7, .4], [at(12), 0, .3], [untie, 9, .3], [at(13), 5, .3], [at(13, 5), 10, .3], [at(13, 11), -4, .3], [at(14), 4, .4], [at(14, 5), -3, .3], [at(15), 6, .3], [at(15, 5), -5, .3], [serve, 9, 0], [serve + 1.6, -3, .5]]),
    turn: track(.75, [[at(9), .45, .3], [at(9, 7), .75, .3]]),
    lookX: track(.8, [[at(9), .1, .3], [at(9, 7), .5, .2], [at(10), .8, .2], [untie, .5, .2], [at(13, 5), .5, .2], [at(13, 11), .8, .2]]),
    lookY: track(0, [[reach, 1, .3], [up, .6, .3], [at(5, 11), .3, .3], [at(6), 0, .2], [at(7, 6), .8, .2], [at(7, 11), 0, .2], [at(9), -.7, .3], [at(9, 7), 1, .2], [at(10), 0, .2], [at(10, 2), .9, .2], [at(11), .3, .2], [at(11, 4), .9, .2], [at(11, 8), 0, .3], [at(12), 0, .1], [untie, 1, .2], [at(13, 3), .3, .3], [at(13, 5), 1, .3], [at(13, 11), 0, .3], [spoon, .7, .3], [taste, 0, .3], [serve, 1, 0], [serve + 1.6, 0, .4]]),
    brow: track(.4, [[at(1), 1, .3], [at(2), .5, .5], [at(3), 1.4, .15], [at(3, 5), .5, .4], [at(5, 8), 1, .3], [at(6, 2), .7, .3], [at(7), 1.2, .15], [at(8), .7, .3], [at(9), .8, .3], [at(9, 7), 1.2, .3], [at(10, 2), 1.6, .15], [at(11), 1.5, .15], [at(11, 4), .7, .4], [at(13, 1), .9, .3], [at(13, 5), 1.4, .3], [at(13, 11), .6, .3], [at(14, 7), 1.4, .2], [at(15), 1.2, .3], [serve, .8, 0]]),
    frown: track(0, [[at(6, 2), .5, .3], [at(7), 0, .2], [at(9, 7), .6, .3], [at(10, 2), -.5, .2], [at(11, 4), -.8, .4], [at(13), 0, .4], [at(13, 5), -.4, .3], [at(14, 7), 0, .3]]),
    smile: track(.8, [[at(2, 3), .2, .4], [at(3), .1, .2], [at(3, 5), .6, .4], [at(5), .7, .3], [at(5, 8), 1.1, .4], [at(6, 2), .3, .3], [at(7), .7, .3], [at(8), .1, .3], [at(9, 7), -.1, .3], [at(10, 2), -.5, .2], [at(11, 4), -.4, .3], [at(13), 0, .3], [at(13, 5), -.4, .3], [at(13, 13), .1, .3], [at(14, 7), .5, .3], [at(14, 14), .9, .3], [at(15), 1.1, .3], [serve, 1.1, 0]]),
    eyes: track(.95, [[at(3), 1.25, .15], [at(3, 5), .95, .4], [at(10, 2), 1.35, .15], [at(10, 5), 1.1, .3], [at(11, 4), .95, .4], [at(13, 6), 1.2, .3], [at(13, 11), .95, .3], [at(15, 5), .8, .3], [serve, .9, 0]]),
    handN: track(REST, [[at(1) - .1, [84, 96], .4], [at(1, 3), [58, 116], .3], [at(1, 7), [110, 130], .3], [at(2), REST, .5], [at(3), [58, 108], .2], [at(3, 5), REST, .5], [at(5), REST, .1], [reach, [26, 226], .4], [up, [20, 132], .45], [down, [178, 206], .5], [set + .15, REST, .5], [at(7), [56, 100], .2], [at(7, 6), [160, 150], .3], [at(7, 9), [54, 112], .4], [at(8), REST, .5], [at(9), [50, 96], .3], [at(9, 7), [174, 214], .4], [at(9, 10), [96, 120], .4], [at(10), REST, .5], [at(11), [48, 100], .15], [at(11, 4), [150, 144], .4], [at(12), [44, 200], .4],
      [untie, [186, 150], .35], [untie + .5, [130, 130], .35], [unwrap, [184, 190], .3], [unwrap + .4, [130, 214], .4], [at(13) - .2, [180, 190], .3], [lift - .35, [196, 146], .3], [lift, [150, 70], .5], [aside, [160, 216], .5], [away, REST, .5], [at(15), [70, 110], .3], [at(15, 2), REST, .4], [at(15, 5), [56, 104], .3], [serve, REST, 0]]),
    handF: track(RESTF, [[at(1) - .1, [206, 78], .4], [at(1, 3), [200, 110], .3], [at(1, 7), [218, 120], .3], [at(2), RESTF, .5], [at(3), [198, 92], .2], [at(3, 5), RESTF, .5], [reach, [120, 214], .4], [up, [104, 158], .45], [down, [226, 146], .5], [set + .15, RESTF, .5], [at(9), [206, 84], .3], [at(9, 3), [214, 96], .3], [at(9, 7), RESTF, .4], [at(11), [202, 90], .15], [at(11, 4), RESTF, .4],
      [untie, [240, 146], .35], [untie + .5, [226, 96], .35], [unwrap, [240, 150], .3], [unwrap + .4, [214, 196], .4], [bare, RESTF, .4], [at(13, 11), [204, 100], .3], [end(13) + .1, RESTF, .5], [at(15, 2), [206, 92], .3], [end(15), RESTF, .5], [serve, RESTF, 0]])
  };

  const her = {
    x: track(900, []), y: track(345, []), sit: track(1, []),
    lean: track(0, [[at(1, 1), 3, .4], [at(2), -3, .25], [at(2, 5), 2, .5], [at(4), 5, .4], [at(5), 1, .4], [at(6), 7, .3], [at(6, 3), 2, .4], [at(7), 0, .4], [at(7, 11), -4, .3], [at(8), -6, .15], [at(8, 3), 7, .4], [at(9), 2, .5], [at(9, 7), 0, .3], [at(10), 8, .2], [at(10, 5), 4, .4], [at(11), 0, .4], [at(12), 8, .2], [at(12, 4), 5, .4], [at(13), 3, .4], [at(13, 6), 7, .4], [spoon, 6, .3], [dip, 9, .3], [taste, 1, .35], [at(14, 7), 3, .3], [at(15), 0, .4], [serve, 3, 0]]),
    tilt: track(0, [[at(1, 1), 4, .3], [at(2), -6, .2], [at(2, 5), 4, .4], [at(3, 5), 7, .4], [at(4), -3, .3], [at(4, 4), 6, .3], [at(5, 8), 0, .3], [at(6), -7, .2], [at(6, 5), 5, .3], [at(7, 6), 7, .4], [at(8), -7, .12], [at(8, 3), 7, .3], [at(9), 3, .3], [at(9, 4), -6, .3], [at(10), 5, .2], [at(10, 7), -4, .3], [at(11), 8, .4], [at(12), 5, .2], [at(12, 4), 8, .3], [at(13, 5), 4, .3], [at(13, 11), -5, .3], [spoon, 6, .3], [taste, -3, .3], [at(14, 3) + .2, 5, .3], [at(14, 5), -5, .3], [at(14, 10), 5, .4], [at(15), 0, .3], [at(15, 7), -8, .4], [serve, 8, 0], [serve + 1.8, -3, .5]]),
    turn: track(.75, []),
    lookX: track(.8, [[at(14, 8), .4, .3], [at(14, 15), .8, .3]]),
    lookY: track(0, [[at(5, 3), .5, .3], [at(5, 11), 1, .3], [at(6), 0, .3], [at(6, 3), 0, .2], [at(7, 6), .9, .3], [at(7, 11), .2, .2], [at(8), 1, .15], [at(8, 2), 0, .2], [at(9, 9), .9, .3], [at(10), 0, .2], [at(10, 1), 1, .2], [at(10, 4), 0, .2], [at(11, 6), .7, .3], [at(12), .8, .2], [at(12, 4), 0, .2], [unwrap, 1, .2], [at(13, 3), 0, .3], [at(13, 6), 1, .3], [at(13, 12), 0, .2], [spoon, 1, .2], [taste + .3, .1, .3], [at(14, 8), -.5, .3], [at(14, 15), 0, .3], [serve, 1, 0], [serve + 1.8, 0, .4]]),
    brow: track(.4, [[at(2), 1.4, .15], [at(2, 5), .7, .4], [at(4), 1.1, .2], [at(6), 1.4, .15], [at(6, 3), .6, .3], [at(7, 11), 1.2, .3], [at(8), 1.7, .12], [at(9, 4), 1.3, .3], [at(10), 1.2, .2], [at(11), .7, .4], [at(12), 1, .2], [at(13, 6), 1.2, .3], [taste, .6, .3], [at(14, 4), 1.4, .2], [at(14, 9), .8, .4], [at(15, 7), 1.1, .3], [serve, .7, 0]]),
    frown: track(0, [[at(6), .3, .2], [at(7, 11), -.3, .3], [at(8), -.8, .15], [at(9, 4), -.6, .3], [at(10, 5), -.2, .3], [at(12), .1, .3], [at(13), -.2, .3], [at(14, 4), 0, .2]]),
    smile: track(.7, [[at(2), .2, .2], [at(2, 5), .5, .4], [at(4), .8, .3], [at(5, 8), .6, .3], [at(6), 0, .2], [at(7, 6), .1, .3], [at(7, 11), -.3, .3], [at(8), -.7, .15], [at(9, 4), -.6, .3], [at(10), -.2, .3], [at(10, 9), .2, .3], [at(11, 4), .7, .4], [at(12), .2, .3], [at(13, 13), .5, .3], [taste, .4, .3], [at(14, 5), 1.1, .3], [at(15), .9, .3], [serve, 1.1, 0]]),
    eyes: track(.95, [[at(2), 1.2, .15], [at(2, 5), .95, .3], [at(6), 1.2, .15], [at(6, 3), .95, .3], [at(8), 1.4, .12], [at(9), 1.1, .3], [at(11), .9, .4], [at(13, 6), 1.15, .3], [taste + .2, .35, .25], [at(14, 4), 1.1, .15], [at(14, 9), .9, .3], [at(15, 7), .7, .3], [serve, .9, 0]]),
    handN: track(REST, [[at(2), [58, 108], .2], [at(2, 5), REST, .5], [at(4), [66, 112], .3], [at(4, 3), [150, 120], .3], [end(4), REST, .5], [at(6), [48, 106], .2], [at(6, 3), [70, 120], .3], [end(6), REST, .5], [at(8), [30, 20], .18], [at(8, 3), [110, 120], .4], [end(8), REST, .5], [at(10), [170, 130], .2], [at(10, 4), [70, 116], .4], [end(10) + .1, REST, .5], [at(12), [150, 130], .2], [at(12, 2), REST, .4],
      [spoon - .1, [120, 214], .35], [spoon + .25, [150, 120], .35], [dip, [214, 142], .3], [taste, [92, -22], .4], [swallow, [96, 40], .3], [putBack, [128, 210], .5], [putBack + .5, REST, .4], [at(14, 13), [58, 112], .3], [end(14), REST, .5], [at(15, 7), [28, 96], .3], [serve, REST, 0]]),
    handF: track(RESTF, [[at(2), [200, 94], .2], [at(2, 5), RESTF, .5], [at(6), RESTF, .1], [at(6, 3), [210, 96], .3], [end(6), RESTF, .5], [at(8), [130, 26], .18], [at(8, 3), [214, 104], .4], [end(8), RESTF, .5], [at(10, 4), [206, 92], .3], [end(10) + .1, RESTF, .5], [at(12), [216, 104], .2], [at(12, 2), RESTF, .4], [at(14, 5), [204, 92], .3], [at(14, 8), RESTF, .4], [at(14, 13), [212, 90], .3], [end(14), RESTF, .5], [serve, RESTF, 0]])
  };

  const camera = track([640, 350, 1.04], [
    [at(1) - .4, [420, 330, 1.4], 1.4], [at(2) - .15, [860, 310, 1.45], 0], [at(3) - .12, [410, 300, 1.48], 0], [at(3, 6), [430, 310, 1.58], 2], [at(4) - .12, [850, 320, 1.42], 0],
    [at(5) - .12, [420, 330, 1.35], 0], [up, [500, 400, 1.32], .8], [at(6) - .5, [780, 380, 1.3], .8], [at(7) - .12, [450, 340, 1.35], 0], [at(7, 6), [530, 380, 1.4], .8], [at(7, 11) - .2, [720, 320, 1.15], .6],
    [at(8) - .15, [860, 310, 1.55], 0], [at(9) - .12, [470, 290, 1.3], 0], [at(9, 7) - .2, [590, 460, 1.5], .7], [at(10) - .15, [840, 320, 1.45], 0], [at(11) - .3, [440, 330, 1.4], 0], [at(11, 4), [520, 410, 1.5], .8],
    [at(12) - .12, [850, 330, 1.42], 0], [end(12) + .1, [600, 420, 1.5], 0], [at(13, 5), [590, 430, 1.6], .9], [at(13, 11), [480, 350, 1.35], .6], [at(14) - .75, [800, 380, 1.35], 0], [dip + .2, [840, 340, 1.5], .8], [at(14, 8), [830, 310, 1.3], .8],
    [at(15) - .12, [440, 320, 1.42], 0], [end(15) + .1, [640, 350, 1.08], .6], [serve, [640, 440, 1.5], 0], [serve + .4, [640, 370, 1.08], 3.6]
  ]);

  const rise = track([452, 690], [[up, [462, 520], .45], [down, [628, 592], .5]]);
  const stain = track(0, [[set, .35, 1], [at(7), .7, 6], [at(9), 1, 4]]);
  const lid = track([628, 506], [[lift, [574, 420], .5], [aside, [556, 574], .5]]);
  const thought = track(0, [[at(9), 1, .35], [at(9, 7) - .25, 0, .25]]);
  const quote = track(0, [[at(7, 11) - .1, 1, .25], [end(7) + .25, 0, .2]]);
  const meant = track(0, [[at(10, 5) - .1, 1, .35], [end(10) + .55, 0, .3]]), hers = track(0, [[at(10, 7) - .1, 1, .3]]);
  const dream = track(0, [[at(14, 14) - .1, 1, .35], [end(14) + .2, 0, .25]]);
  const cut = track(0, [[serve - .3, 1, .28], [serve + .02, 0, .5]]);
  const labels = [
    { at: at(6, 2), text: "das Paket", x: 628, y: 462, up: true },
    { at: at(11, 6), text: "die Schleife", x: 628, y: 462, up: true },
    { at: at(13, 7) - .1, text: "der Deckel", x: 574, y: 392, up: true, until: 1.3 },
    { at: serve + 1.3, text: "der Apfelkuchen", x: 628, y: 520, up: true, until: 2.4 }
  ];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 });
  const alive = room.alive(n, api.calm, room.LAID_CANDLE);
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const between = (t, a, b) => t >= a && t < b;

  return function render(t) {
    alive(t);
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    const lidHeld = between(t, lift, aside + .5), spoonHeld = between(t, spoon + .2, putBack + .45);
    a.gripN = lidHeld || between(t, up - .1, set) || between(t, untie, unwrap + .3) ? "hold" : between(t, at(7, 6), at(7, 9)) ? "point" : "open";
    a.gripF = between(t, untie, unwrap + .3) ? "hold" : "open";
    b.gripN = spoonHeld ? "hold" : between(t, at(10), at(10, 4)) || between(t, at(12), at(12, 2)) ? "point" : "open";
    if (between(t, swallow - .35, swallow)) b.mouth = [.25, 0, .4];
    poseHim(a); const hb = poseHer(b);

    /* the parcel: up from the floor behind the table, then on it */
    const [px, py] = rise(t), onTable = t >= down;
    show("rising", between(t, up - .2, down)); move("rising", px, py);
    show("parcel", onTable && t < unwrap + .35); move("parcel", px, py); show("ribbon", t < untie + .4);
    show("open", between(t, unwrap + .35, serve)); show("melt", t >= lift);
    show("lid", between(t, unwrap + .35, aside + .5)); const [lx, ly] = lid(t); move("lid", lx, ly, " rotate(" + f(t < lift ? 0 : -8) + ") scale(" + f(lidHeld ? .92 : 1) + ")"); show("lidDown", between(t, aside + .5, serve));
    const w = stain(t); show("stain", w > .02 && t < serve); n.stain.setAttribute("opacity", f(Math.min(1, w * 1.2))); n.stain.setAttribute("transform", "translate(628,596) scale(" + f(.5 + w * .5) + ") translate(-628,-596)");
    show("drops", between(t, set + .3, unwrap) && !api.calm);
    [...n.drops.children].forEach((e, i) => { const p = ((t * .55 + i * .47) % 1), q = Math.min(1, p / .35), g = Math.max(0, (p - .5) / .5); e.setAttribute("transform", "translate(" + (i ? 652 : 592) + "," + f(600 + g * g * 110) + ") scale(" + f(.3 + q * .7) + ")"); e.setAttribute("opacity", f(1 - g)); });

    /* the spoon points from her fingers towards the tub, then towards her mouth */
    show("spoon", spoonHeld); show("spoonful", between(t, dip + .25, swallow - .1));
    const toMouth = track(0, [[taste, 1, .35], [swallow, 0, .3]])(t);
    move("spoon", hb.N[0] - 26 * (1 - toMouth) + 4 * toMouth, hb.N[1] + 8 - 16 * toMouth, toMouth > .5 ? " rotate(-14)" : " scale(-1,1) rotate(" + (t < taste ? 38 : 10) + ")");

    show("served", t >= serve); show("steam", t >= serve); const s = (t * .5) % 1; move("steam", 628, 520 - s * 14); n.steam.setAttribute("opacity", f(.6 * Math.sin(s * Math.PI)));

    /* laid over the picture */
    const fade = (key, v, px, py, size) => { show(key, v > .01); n[key].setAttribute("opacity", f(v)); move(key, px, py, " scale(" + f(size * (.85 + .15 * v)) + ")"); };
    fade("thought", thought(t), 640, 180, .95); fade("quote", quote(t), 652, 104, .95); fade("dream", dream(t), 610, 190, 1.05);
    const m = meant(t); show("dim", m > .01); n.dim.setAttribute("opacity", f(m * .6)); fade("meant", m, 640, 352, 1.42);
    const k = hers(t); show("meantHer", k > .01); n.meantHer.setAttribute("opacity", f(k));
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));

    const label = labels.find((l) => between(t, l.at, l.at + (l.until || 1.8)));
    n.label.innerHTML = label ? api.label(label, t - label.at, z, label.until || 1.8) : "";
  };
}
