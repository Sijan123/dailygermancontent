/*
 * Nur noch Senf.
 *
 * Jonas thinks it is an ordinary Saturday; the calendar shows whose Saturday it is.
 * The one thing in his fridge is the one thing that is missing next door.
 */

import { figure, puppet } from "../engine/cast.js";
import { track } from "../engine/timeline.js";
import * as room from "../engine/places/kitchen.js";

export const gaps = { 1: 1.4, 2: .45, 3: .4, 4: .5, 5: .9, 6: .5, 7: .7, 8: .5, 9: 1.5, 10: .8, 11: 1.9, 12: .8, 13: .7, 14: .5, 15: .7 };
export const tail = 6;
export const extras = [];
export const words = [
  ["der zweite Weihnachtstag", "Boxing Day, 26 December"], ["einkaufen", "to go shopping"], ["erst am Montag", "not until Monday"], ["der Kühlschrank", "fridge"], ["das Glas Senf", "jar of mustard"],
  ["Es klingelt.", "The doorbell's ringing."], ["die Nachbarin von nebenan", "the neighbour from next door"], ["Das habe ich total vergessen.", "I completely forgot about it."], ["Wenn wir Glück haben, …", "If we're lucky, …"]
];

/* ---- things ---- */

const PAINT = '<linearGradient id="nsBag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9a47c"/><stop offset=".55" stop-color="#f1e4c4"/><stop offset="1" stop-color="#c4ad82"/></linearGradient><linearGradient id="nsBowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f5d8a"/><stop offset=".55" stop-color="#6b9cc4"/><stop offset="1" stop-color="#2c5580"/></linearGradient><linearGradient id="nsSausage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e69a6a"/><stop offset=".5" stop-color="#b95a36"/><stop offset="1" stop-color="#833720"/></linearGradient>';
/* Hangs from 0,0, its handles; its bottom is at y 116. */
const BAG = '<path d="M-22,40Q-20,2 0,0Q20,2 22,40" fill="none" stroke="#9c8558" stroke-width="7"/><path d="M-46,36H46L52,108Q52,116 44,116H-44Q-52,116 -52,108Z" fill="url(#nsBag)" stroke="#8d7748" stroke-width="2.500" stroke-linejoin="round"/><path d="M-46,36Q0,46 46,36M-30,60Q-36,86 -28,112M26,64Q34,88 30,110" fill="none" stroke="#9c8558" stroke-width="2.500" opacity=".7"/><path d="M0,98C-26,80 -20,62 -8,64Q-1,66 0,73Q1,66 8,64C20,62 26,80 0,98Z" fill="#c4553f"/>';
const salad = (() => { let o = "", s = 5; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 26; i++) { const a = r() * Math.PI, q = r(), x = Math.cos(a) * 78 * Math.sqrt(q), y = -64 - Math.sin(a) * 30 * Math.sqrt(q); o += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="15" ry="9" transform="rotate(' + (r() * 60 - 30).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')" fill="' + ["#f6e19a", "#fbedb8", "#edd07a"][i % 3] + '" stroke="#c9a546" stroke-width="1.500"/>'; } for (let i = 0; i < 20; i++) { const x = (r() - .5) * 130, y = -66 - r() * 24; o += '<path d="M' + x.toFixed(1) + "," + y.toFixed(1) + 'l6,-3" stroke="' + (i % 3 ? "#4c8a4a" : "#c4553f") + '" stroke-width="4" stroke-linecap="round"/>'; } return o; })();
const BOWL = '<ellipse cy="2" rx="86" ry="9" fill="url(#ktShadow)"/><ellipse cy="-60" rx="96" ry="17" fill="#254a70"/>' + salad + '<path d="M-96,-60Q-86,0 -40,2H40Q86,0 96,-60Q0,-32 -96,-60Z" fill="url(#nsBowl)"/><path d="M-90,-42Q0,-14 90,-42" fill="none" stroke="#f3ead2" stroke-width="5"/><path d="M52,-74L104,-122" stroke="#a9713f" stroke-width="9" stroke-linecap="round"/>';
const sausage = (x, y, r) => '<g transform="translate(' + x + "," + y + ") rotate(" + r + ')"><path d="M-52,2C-54,-12 -36,-16 0,-14S54,-14 52,0C54,14 32,13 0,11S-52,16 -52,2Z" fill="url(#nsSausage)" stroke="#6b2b18" stroke-width="2"/><path d="M-36,-7Q0,-11 34,-7" fill="none" stroke="#ffd2a6" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>';
const PLATTER = '<ellipse cy="3" rx="118" ry="11" fill="url(#ktShadow)"/><ellipse cy="-8" rx="114" ry="17" fill="#d3c8b2"/><ellipse cy="-11" rx="114" ry="16" fill="#fbf7ee"/><ellipse cy="-11" rx="106" ry="13" fill="none" stroke="#2f5d8a" stroke-width="2.500"/>' + sausage(-46, -20, -5) + sausage(48, -20, 6) + sausage(-2, -24, 2) + sausage(-26, -38, 4) + sausage(28, -38, -4);
const plate = '<ellipse cy="3" rx="60" ry="8" fill="url(#ktShadow)"/><ellipse cy="-2" rx="58" ry="10" fill="#d9cfbd"/><ellipse cy="-4" rx="58" ry="9.500" fill="#fbf7ee"/><ellipse cy="-4" rx="38" ry="5.500" fill="#eee6d6"/>';
const STEAM = '<g data-s="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M-34,0q-10,-12 0,-24t0,-24"/><path d="M0,-4q-10,-12 0,-24t0,-24"/><path d="M34,0q-10,-12 0,-24t0,-24"/></g>';

/* ---- laid over the picture ---- */

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
/* A shop, open or shut. */
const shop = (open) => '<path d="M-62,-34H62V62H-62Z" fill="' + (open ? "#fff0c4" : "#8d97a6") + '" stroke="#3a4456" stroke-width="4"/><path d="M-72,-34L-60,-66H60L72,-34Z" fill="#fbf6ea" stroke="#3a4456" stroke-width="4" stroke-linejoin="round"/><path d="M-48,-66L-55,-34H-31L-28,-66ZM-9,-66L-10,-34H12L11,-66ZM30,-66L33,-34H57L49,-66Z" fill="' + (open ? "#4f9a5c" : "#c4473d") + '"/>' +
  (open ? '<path d="M-14,62V-4H26V62Z" fill="#b57a42"/><circle cx="18" cy="32" r="3.500" fill="#3a2a1a"/><path d="M-50,-14H-24V20H-50Z" fill="#fff" stroke="#3a4456" stroke-width="3"/>' : '<path d="M-52,-24H52V62H-52Z" fill="#c3cad3"/><path d="M-52,-8H52M-52,8H52M-52,24H52M-52,40H52" stroke="#7d8796" stroke-width="3"/>') +
  '<g transform="translate(0,20) rotate(-6)"><rect x="-55" y="-20" width="110" height="40" rx="8" fill="' + (open ? "#2f7d46" : "#c02f2c") + '" stroke="#fff" stroke-width="4"/><text y="10" font-size="27" text-anchor="middle" fill="#fff" ' + FONT + '>' + (open ? "OFFEN" : "ZU") + '</text></g>';
const day = (x, name, date, what, open, tone) => '<g transform="translate(' + x + ',0)"><rect x="-104" y="-136" width="208" height="300" rx="18" fill="#fffdf8"/><path d="M-104,-84V-118Q-104,-136 -86,-136H86Q104,-136 104,-118V-84Z" fill="' + tone + '"/><text y="-100" font-size="27" text-anchor="middle" fill="#fff" ' + FONT + '>' + name + '</text><text y="-28" font-size="58" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + date + '</text><g transform="translate(0,56) scale(.86)">' + shop(open) + '</g><text y="146" font-size="21" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>' + what + '</text></g>';
const RED = "#b8383a", BLUE = "#2f5d8a";
const CALENDAR = '<g data-s="calendar"><g data-s="day25">' + day(-336, "Freitag", "25.", "1. Weihnachtstag", false, RED) + '</g><g data-s="day26a">' + day(-112, "Samstag", "26.", "Jonas denkt: offen", true, BLUE) + '</g><g data-s="day26b">' + day(-112, "Samstag", "26.", "2. Weihnachtstag", false, RED) + '</g><g data-s="day27">' + day(112, "Sonntag", "27.", "auch zu", false, RED) + '</g><g data-s="day28">' + day(336, "Montag", "28.", "endlich!", true, BLUE) + '</g></g>';
const BUBBLE = '<path d="M-112,-70H112Q134,-70 134,-48V44Q134,66 112,66H34L4,104L-2,66H-112Q-134,66 -134,44V-48Q-134,-70 -112,-70Z" fill="#fffdf8" stroke="#8a5f3d" stroke-width="4"/>';
const ASKS = '<g data-s="asks">' + BUBBLE + '<g transform="translate(-34,46) scale(1.15)">' + room.MUSTARD + '</g><text x="58" y="26" font-size="76" text-anchor="middle" fill="#c4553f" ' + FONT + '>?</text></g>';
const OFFERS = '<g data-s="offers">' + BUBBLE + '<g data-s="offer1" transform="translate(-60,20) scale(.52)">' + PLATTER + '</g><g data-s="offer2" transform="translate(68,30) scale(.56)">' + BOWL + '</g></g>';

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + PAINT + '</defs><g data-s="world">' + room.ROOM + '<g data-s="jarIn">' + room.MUSTARD + '</g>' + him.back + her.back + room.WORKTOP +
      '<g data-s="served"><g transform="translate(300,516)">' + plate + '</g><g transform="translate(990,520)">' + BOWL + '</g><g transform="translate(590,520) scale(.84)">' + PLATTER + '</g><g transform="translate(722,520)">' + room.MUSTARD + '</g></g>' +
      '<g data-s="bag">' + BAG + '</g><g data-s="jar">' + room.MUSTARD + '</g>' + him.armF + her.armF + him.armN + her.armN + '<g data-s="bagDown">' + BAG + '</g>' + STEAM + ASKS + OFFERS + room.GLOW + '<g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + CALENDAR + '<rect data-s="cut" width="1280" height="720" fill="#141b28"/>';
}

export const sounds = (T) => {
  const at = T.at, end = T.end;
  return { beds: [["hum", 0, at(8, 4), .07], ["hum", at(8, 4), at(13), .14], ["hum", at(13), T.duration, .06]],
    cues: [["paper", .5, .25], ["paper", at(5, 6), .25], ["punch", at(4, 9), .4], ["dot", at(6, 3), .25], ["dot", at(6, 9), .3], ["fridge", at(8, 4) + .3, .5], ["clink", at(9, 9) + .45, .3], ["doorbell", end(10) + .3, .45], ["doorbell", at(11, 4), .2],
      ["clink", end(15) + .85, .35], ["clink", end(15) + 2.3, .25], ["clink", end(15) + 3.9, .2]] };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [70, 256], RESTF = [130, 236], TALK = [56, 112], TALKF = [208, 96];
  const drop = at(5, 5), grab = at(8, 4) - .1, pull = grab + .4, let_go = pull + .5;
  const reach = at(9, 6), got = at(9, 8), set = at(9, 9) + .45;
  const lift = at(15, 3) - .1, serve = end(15) + .8, ding = end(10) + .3;

  const him = {
    x: track(400, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1), 4, .4], [at(1, 4), -2, .4], [at(2), 0, .3], [at(3), -4, .2], [at(3, 4), 4, .4], [at(4, 5), 0, .5], [at(5), -5, .15], [drop, 4, .5], [at(6), 0, .4], [at(7), 3, .2], [at(7, 4), 1, .3], [grab - .4, 7, .4], [let_go, 0, .5], [at(9), 2, .3], [reach - .1, 9, .4], [set, 3, .5], [at(10), 0, .4], [ding + .1, -3, .15], [at(11), 2, .4], [at(11, 3), 5, .4], [at(12, 7), 2, .4], [at(12, 11), 6, .3], [at(13), 0, .4], [at(14, 9), 5, .4], [at(15), 2, .3], [lift, -2, .4], [at(15, 9), -4, .3], [serve, 2, 0]]),
    tilt: track(0, [[at(1), -5, .3], [at(1, 4), 4, .4], [at(2), 5, .3], [at(3), -7, .2], [at(3, 4), 4, .3], [at(4, 3), 0, .3], [at(4, 9), 7, .3], [at(5), -9, .15], [at(5, 5), 9, .4], [at(6), 4, .3], [at(6, 7), 8, .4], [at(7), -7, .15], [at(7, 4), 4, .3], [at(8, 5), 0, .4], [grab, 6, .3], [at(9), -5, .3], [at(9, 3), 5, .3], [reach, 9, .3], [set, 3, .4], [at(10, 2), 8, .5], [ding + .1, -8, .15], [at(11, 3), 6, .4], [at(12), 0, .3], [at(12, 11), -8, .2], [at(13), 5, .3], [at(14), -4, .3], [at(14, 9), 6, .4], [at(15), 7, .3], [at(15, 5), -5, .3], [at(15, 9), 5, .3], [serve, 8, 0], [serve + 2, -3, .5]]),
    turn: track(.75, []),
    lookX: track(.8, []),
    lookY: track(0, [[at(1, 5), .5, .3], [at(2), 0, .3], [at(5, 5), .7, .3], [at(6), 0, .3], [at(7, 4), 0, .3], [grab - .3, .5, .3], [at(9), 0, .3], [at(9, 2), .3, .2], [at(9, 9) + .3, 1, .2], [at(10), .2, .3], [at(10, 5), .9, .3], [ding + .1, -.1, .15], [at(12, 11), 1, .2], [at(13), 0, .3], [at(14), 0, .2], [at(15), 0, .3], [lift, .3, .2], [at(15, 7), 0, .2], [serve, 1, 0], [serve + 2, 0, .4]]),
    brow: track(.4, [[at(1), 1, .3], [at(2), .9, .3], [at(3), .3, .2], [at(3, 4), 1.1, .3], [at(4, 9), 1.5, .2], [at(5), 1.8, .12], [at(5, 5), .7, .4], [at(6, 7), 1.2, .3], [at(7), 1.6, .15], [at(8), .8, .3], [at(9), 1, .3], [at(9, 7), .7, .3], [at(10, 2), .9, .3], [ding + .1, 1.7, .1], [at(11, 3), 1.1, .3], [at(12, 11), 1.8, .2], [at(13), 1.2, .3], [at(14, 9), 1.7, .3], [at(15), 1.2, .3], [serve, .8, 0]]),
    frown: track(0, [[at(3), .5, .2], [at(4), .2, .3], [at(5), -.8, .15], [at(6), -.5, .3], [at(7, 3), -.7, .3], [at(9), -.3, .3], [at(10), -.5, .3], [ding, 0, .2], [at(11, 3), .3, .3], [at(12, 11), -.2, .2], [at(13), 0, .3]]),
    smile: track(.9, [[at(2, 2), .3, .4], [at(3), .3, .2], [at(3, 4), .9, .3], [at(4, 4), .3, .4], [at(5), -.5, .15], [at(5, 8), -.2, .4], [at(6, 7), -.5, .3], [at(7), -.6, .2], [at(9), -.2, .3], [at(10, 5), -.3, .3], [ding + .1, 0, .2], [at(12), .4, .3], [at(12, 11), .8, .3], [at(13, 1), 1, .3], [at(14, 9), 1.2, .3], [at(15), 1.1, .3], [serve, 1.2, 0]]),
    eyes: track(.95, [[at(4, 9), 1.2, .15], [at(5), 1.35, .1], [at(5, 5), 1, .4], [at(7), 1.25, .15], [at(7, 4), 1, .3], [ding + .1, 1.35, .1], [at(11, 3), 1, .4], [at(12, 11), 1.35, .15], [at(13), 1, .4], [at(14, 9), 1.2, .2], [at(15), .95, .3], [serve, .85, 0]]),
    handN: track([58, 158], [[at(1, 4), [72, 144], .4], [at(2), [58, 166], .5], [at(3), [64, 152], .3], [at(4), [58, 168], .5], [at(5), [50, 158], .2], [drop, [-44, 176], .5], [drop + .6, REST, .5], [at(7), TALK, .25], [at(7, 4), [60, 130], .3], [end(7) + .1, REST, .5], [at(9), [58, 120], .3], [at(9, 5), REST, .5], [at(10, 7), REST, .1], [ding + .1, [52, 140], .25], [at(11, 3), [44, 104], .3], [end(11) + .2, REST, .5], [at(15), [54, 118], .3], [lift, REST, .4], [serve, [22, 260], 0]]),
    handF: track(RESTF, [[at(1), TALKF, .4], [at(1, 3), [196, 120], .3], [end(1), RESTF, .5], [at(3), [204, 88], .25], [at(3, 4), [214, 112], .3], [end(3), RESTF, .5], [at(5), [196, 80], .2], [at(5, 5), RESTF, .5], [at(7, 4), [222, 78], .3], [end(7), RESTF, .5], [grab - .45, [178, 106], .4], [pull, [222, 104], .5], [let_go + .05, RESTF, .5], [at(9, 2), [146, 96], .3], [at(9, 5), [196, 110], .3], [reach, [232, 66], .4], [got, [214, 40], .4], [set - .3, [190, 200], .55], [set + .35, RESTF, .4], [at(11, 3), [204, 92], .3], [end(11) + .2, RESTF, .5], [at(12, 11), [172, 206], .3], [at(13, 1), RESTF, .4], [lift - .35, [190, 200], .3], [lift, [206, 46], .45], [end(15) + .5, [200, 60], .4], [serve, [196, 112], 0], [serve + 3, [206, 98], .6]])
  };

  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(0, [[at(1, 4), 3, .4], [at(2), -4, .2], [at(2, 2), 4, .4], [at(3), 0, .4], [at(4), 3, .3], [at(4, 6), 6, .3], [at(5), 0, .4], [at(6), 3, .4], [at(7), 0, .3], [at(7, 5), 4, .4], [at(8), 2, .3], [at(8, 2), 6, .3], [let_go, 9, .5], [at(9, 5), 5, .5], [at(10), -4, .3], [at(10, 2), 2, .4], [ding + .1, -5, .15], [at(11, 3), -2, .4], [at(12, 11), 1, .3], [at(13), -5, .15], [at(13, 2), 6, .4], [at(14), -2, .4], [at(14, 9), 2, .4], [at(15), 2, .4], [at(15, 9), 5, .4], [serve, 3, 0]]),
    tilt: track(0, [[at(1, 4), 5, .4], [at(2), -7, .15], [at(2, 4), 5, .3], [at(3), 4, .3], [at(3, 4), 8, .4], [at(4), -3, .3], [at(4, 6), 6, .3], [at(5), 0, .3], [at(5, 6), 7, .4], [at(6), -4, .3], [at(6, 7), 6, .3], [at(7, 5), 7, .4], [at(8), -7, .2], [at(8, 5), 5, .3], [let_go, 9, .4], [at(9, 9), -5, .3], [at(10), -7, .3], [at(10, 2), 6, .3], [at(10, 7), -6, .3], [ding + .1, -8, .12], [at(12), 5, .4], [at(12, 11), -8, .2], [at(13), -9, .12], [at(13, 2), 7, .3], [at(14, 3), 6, .4], [at(14, 9), -5, .3], [at(15, 2), 4, .3], [at(15, 9), 9, .4], [serve, 7, 0], [serve + 2.2, -4, .5]]),
    turn: track(.75, [[ding + .15, .1, .25], [at(11, 3), .55, .3], [at(12), .05, .3], [at(12, 11), .6, .25], [at(13), .1, .2], [at(13, 2), .45, .3], [at(14), .05, .3], [at(15) - .1, .75, .3]]),
    lookX: track(.8, [[ding + .1, -1, .15], [at(11, 3), .8, .2], [at(12), -1, .25], [at(12, 11), .8, .2], [at(13), -.9, .15], [at(14), -1, .2], [at(15) - .1, .8, .2]]),
    lookY: track(0, [[at(1, 5), .5, .3], [at(2), 0, .2], [at(5, 6), .4, .3], [at(6), 0, .2], [let_go, .7, .3], [at(9, 9) + .3, 1, .3], [at(10), 0, .2], [at(10, 4), .9, .2], [at(10, 7), 0, .2], [at(12, 11), .9, .2], [at(13), 0, .2], [at(15, 3), .1, .3], [serve, 1, 0], [serve + 2, 0, .4]]),
    brow: track(.4, [[at(2), 1.6, .15], [at(2, 4), .9, .3], [at(3, 4), 1, .3], [at(4), .7, .3], [at(4, 9), 1.3, .2], [at(5, 6), .8, .3], [at(6, 3), 1.2, .3], [at(7, 5), 1.3, .3], [at(8, 5), .9, .3], [let_go, 1.3, .3], [at(10), .2, .3], [at(10, 7), .9, .2], [ding + .1, 1.6, .1], [at(12, 11), 1.8, .15], [at(13), 1.9, .12], [at(14, 9), 1.8, .2], [at(15), 1, .4], [serve, .7, 0]]),
    frown: track(0, [[at(2), .3, .2], [at(3), .3, .3], [at(4), 0, .3], [at(7, 5), -.3, .3], [at(10), .5, .3], [ding, 0, .2], [at(13), -.2, .2]]),
    smile: track(.8, [[at(2), 0, .15], [at(3), .3, .3], [at(4), .6, .3], [at(5), .9, .4], [at(6), .5, .3], [at(7, 5), .1, .3], [at(8), .2, .2], [at(8, 5), .7, .3], [at(9, 3), .1, .4], [at(10), -.4, .2], [ding + .1, .1, .2], [at(12), .4, .3], [at(13), .6, .15], [at(13, 3), 1.1, .3], [at(14, 9), 1.3, .3], [at(15), .9, .4], [at(15, 9), 1.3, .3], [serve, 1.2, 0]]),
    eyes: track(.95, [[at(2), 1.25, .15], [at(2, 4), 1, .3], [at(10), .75, .3], [at(10, 5), .95, .3], [ding + .1, 1.35, .1], [at(11, 3), 1, .3], [at(12, 11), 1.35, .15], [at(13, 2), 1, .3], [at(14, 9), 1.25, .2], [at(15), .95, .3], [at(15, 9), .75, .3], [serve, .85, 0]]),
    handN: track(REST, [[at(2), TALK, .2], [at(2, 5), [70, 130], .3], [end(2), REST, .5], [at(4), [58, 118], .3], [at(4, 6), [128, 128], .3], [end(4) + .3, REST, .5], [at(6), [60, 120], .3], [end(6) + .2, REST, .5], [at(8), [54, 116], .3], [at(8, 2), [150, 112], .3], [at(8, 5), [60, 128], .4], [end(8), REST, .5], [at(10), [46, 120], .3], [at(10, 2), [140, 150], .3], [at(10, 7), [54, 110], .3], [end(10), REST, .4], [at(13), [44, 104], .15], [at(13, 2), [142, 142], .3], [end(13), REST, .5], [at(14, 9), [30, 92], .3], [at(15), REST, .5], [serve, [14, 262], 0]]),
    handF: track(RESTF, [[at(2), TALKF, .2], [end(2), RESTF, .5], [at(4, 6), [214, 88], .3], [end(4) + .3, RESTF, .5], [at(6, 4), [206, 100], .3], [end(6) + .2, RESTF, .5], [at(10, 7), [210, 86], .3], [end(10), RESTF, .4], [at(13), [198, 82], .15], [end(13), RESTF, .5], [at(14, 9), [150, 100], .3], [at(15), RESTF, .5], [serve, [78, 250], 0]])
  };

  const camera = track([640, 350, 1.05], [
    [at(1) - .5, [430, 280, 1.42], 1.4], [at(2) - .15, [850, 260, 1.5], 0], [at(3) - .12, [430, 260, 1.5], 0], [at(3, 4), [450, 260, 1.62], 1.6], [at(4) - .12, [850, 260, 1.5], 0], [at(5) - .15, [420, 230, 1.75], 0], [drop, [440, 330, 1.45], .7],
    [at(6) - .12, [850, 260, 1.45], 0], [at(7) - .15, [430, 250, 1.6], 0], [at(7, 4), [530, 290, 1.4], .7], [at(8) - .12, [850, 260, 1.5], 0], [at(8, 4) - .1, [610, 300, 1.32], .7], [at(9) - .9, [620, 290, 1.5], .8], [at(9, 3), [610, 280, 1.8], .8], [got + .1, [560, 290, 1.42], .7],
    [at(10) - .12, [850, 270, 1.5], 0], [ding - .1, [1010, 230, 1.45], .5], [at(11) - .1, [440, 260, 1.5], 0], [at(12) - .15, [1010, 250, 1.6], 0], [at(12, 11) + .3, [980, 280, 1.45], .8], [at(13) - .12, [850, 260, 1.55], 0], [at(14) - .12, [1010, 250, 1.6], 0], [at(14, 14), [700, 320, 1.15], 1],
    [at(15) - .12, [450, 290, 1.4], 0], [lift + .3, [520, 270, 1.6], 1], [serve, [640, 420, 1.55], 0], [serve + .5, [640, 340, 1.06], 3.8]
  ]);

  const fridge = track(0, [[pull, 1, .8], [at(13) - .1, 0, 0]]);
  const ring = track(0, [[ding, 1, .05], [ding + .35, .2, .1], [ding + .48, 1, .05], [ding + 1.1, 0, .4], [at(11, 4), .5, .05], [at(11, 6), 0, .4]]);
  const calendar = track(0, [[at(4, 5) - .1, 1, .35], [end(4) + .45, 0, .25], [at(6, 1) - .1, 1, .35], [at(6, 11) - .1, 0, .3]]);
  const flip = track(0, [[at(4, 9) - .05, 1, .35]]), sunday = track(.28, [[at(6, 3) - .1, 1, .3]]), monday = track(.28, [[at(6, 9) - .1, 1, .3]]), older = track(1, [[at(6), .5, 0]]);
  const asks = track(0, [[at(12, 10), 1, .3], [end(12) + .35, 0, .25]]), offers = track(0, [[at(14, 8), 1, .3], [at(14, 14), 0, .25]]), second = track(0, [[at(14, 11), 1, .3]]);
  const cut = track(0, [[serve - .3, 1, .28], [serve + .02, 0, .5]]);
  const labels = [
    { at: at(7, 5), text: "der Kühlschrank", x: 645, y: 400, up: false, until: 1.4 },
    { at: at(9, 4) - .1, text: "die Zitrone", x: 602, y: 268, up: true, until: 1.2 },
    { at: at(9, 9) + .3, text: "der Senf", x: 628, y: 432, up: true, until: 1.6 },
    { at: serve + 1.2, text: "die Würstchen", x: 590, y: 470, up: true, until: 3 },
    { at: serve + 1.8, text: "der Kartoffelsalat", x: 966, y: 414, up: true, until: 2.4 }
  ];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), alive = room.alive(n, api.calm);
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const between = (t, a, b) => t >= a && t < b;
  const JAR = [628, 516];

  return function render(t) {
    alive(t, { door: fridge(t), ring: ring(t) });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    const bagHeld = t < drop + .55, jarHeld = between(t, got, set) || between(t, lift - .05, serve);
    a.gripN = bagHeld ? "hold" : "open";
    a.gripF = jarHeld || between(t, grab - .1, let_go) ? "hold" : between(t, at(9, 2), at(9, 5)) ? "point" : "open";
    b.gripN = between(t, at(8, 2), at(8, 5)) || between(t, at(10, 2), at(10, 7)) || between(t, at(13, 2), end(13)) ? "point" : "open";
    const ha = poseHim(a); poseHer(b);

    /* the bag goes from his hand onto the worktop and stays there */
    const slid = Math.min(1, Math.max(0, (t - drop - .55) / .35)); show("bag", bagHeld); show("bagDown", !bagHeld && t < serve);
    if (bagHeld) move("bag", ha.N[0] + 14, Math.min(ha.N[1] + 2, 410)); else move("bagDown", 312 + (1 - slid) * 58, 410);

    /* the jar: on the shelf, in his hand, on the worktop, and in his hand again */
    show("jarIn", fridge(t) > .02 && t < got); move("jarIn", 668, room.SHELF);
    show("jar", between(t, got, serve));
    const [jx, jy] = jarHeld ? [ha.F[0] + 34, ha.F[1] + 58] : JAR; move("jar", jx, jy);

    show("served", t >= serve); show("steam", t >= serve); const s = (t * .5) % 1; move("steam", 590, 462 - s * 14); n.steam.setAttribute("opacity", f(.6 * Math.sin(s * Math.PI)));

    /* laid over the picture */
    const fade = (key, v, px, py, size) => { show(key, v > .01); n[key].setAttribute("opacity", f(v)); move(key, px, py, " scale(" + f(size * (.85 + .15 * v)) + ")"); };
    fade("asks", asks(t), 1140, 160, .92); fade("offers", offers(t), 1130, 160, 1.05); const o2 = second(t); show("offer2", o2 > .01); n.offer2.setAttribute("opacity", f(o2));
    const c = calendar(t); show("dim", c > .01); n.dim.setAttribute("opacity", f(c * .62)); fade("calendar", c, 640, 350, 1.32);
    const q = flip(t); show("day26a", q < .5); show("day26b", q >= .5);
    const squash = Math.max(.04, Math.abs(1 - 2 * q)); ["day26a", "day26b"].forEach((k) => n[k].setAttribute("transform", "translate(-112,0) scale(" + f(squash) + ",1) translate(112,0)"));
    n.day25.setAttribute("opacity", f(older(t))); n.day26b.setAttribute("opacity", f(older(t))); n.day27.setAttribute("opacity", f(sunday(t))); n.day28.setAttribute("opacity", f(monday(t)));
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));

    const on = labels.filter((l) => between(t, l.at, l.at + l.until));
    n.label.innerHTML = on.map((l) => api.label(l, t - l.at, z, l.until)).join("");
  };
}
