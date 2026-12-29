/*
 * Hier steht eine Mütze.
 *
 * passen, stehen, gefallen: the card asks three questions about one jumper. Jonas and Lena give
 * opposite answers, and so everybody gets the right thing without changing anything.
 */

import { figure, puppet, dress } from "../engine/cast.js";
import { track } from "../engine/timeline.js";
import * as room from "../engine/places/clothesshop.js";

export const gaps = { 1: 2.2, 2: .5, 3: .5, 4: .4, 5: .9, 6: .9, 7: .6, 8: .5, 9: 1, 10: .4, 11: .5, 12: .6, 13: 1.5, 14: .6, 15: .6 };
export const tail = 6;
export const extras = [];
export const words = [
  ["der Pullover, die Mütze", "jumper, (woolly) hat"], ["umtauschen", "to exchange"], ["der Kassenbon", "receipt"], ["Er passt mir.", "It fits me. (size)"], ["Er steht mir.", "It suits me. (looks)"], ["Er gefällt mir.", "I like it. (taste)"], ["Hier steht: …", "It says here: …"], ["Wem gehört das?", "Whose is this?"],
  ["Hast du den Kassenbon dabei?", "Have you got the receipt with you?"], ["Steht sie mir?", "Does it suit me?"], ["Zeig mal! Setz sie mal auf!", "Show me! Try it on! (a hat)"]
];

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"', MONO = 'font-family="IBM Plex Mono,Courier New,monospace" font-weight="600"';
const GREEN = "#2f7d5a", RED = "#b5462f", YELLOW = { top: "#e0b02c", topLit: "#f7d468", topDark: "#9a7212", topFar: "#c4961f" };

/* ---- things ---- */

/* The moose, round 0,0, about 90 wide. */
const MOOSE = '<path d="M-14,-22C-22,-46 -46,-34 -52,-52M-34,-41L-40,-58M-24,-36L-22,-56M14,-22C22,-46 46,-34 52,-52M34,-41L40,-58M24,-36L22,-56" fill="none" stroke="#6b3f22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20,-18L-40,-22Q-38,-8 -22,-8ZM20,-18L40,-22Q38,-8 22,-8Z" fill="#8a5630"/><path d="M-22,-18C-22,-32 22,-32 22,-18C22,-4 26,8 28,22C28,44 -28,44 -28,22C-26,8 -22,-4 -22,-18Z" fill="#a0683c" stroke="#6b3f22" stroke-width="3"/><circle cx="-9" cy="-10" r="6" fill="#fff"/><circle cx="9" cy="-10" r="6" fill="#fff"/><circle cx="-8" cy="-9" r="3" fill="#2a1a14"/><circle cx="8" cy="-9" r="3" fill="#2a1a14"/><circle cy="18" r="13" fill="#d6382e"/><circle cx="-4" cy="13" r="4" fill="#fff" opacity=".75"/><path d="M-12,34Q0,40 12,34" fill="none" stroke="#6b3f22" stroke-width="3" stroke-linecap="round"/>';
/* Its collar at 0,0; 200 wide with the sleeves, 190 high. */
const JUMPER = '<path d="M-54,10C-86,24 -98,80 -100,146L-66,150C-64,110 -60,86 -50,70Z" fill="#c4961f" stroke="#8a640f" stroke-width="3" stroke-linejoin="round"/><path d="M54,10C86,24 98,80 100,146L66,150C64,110 60,86 50,70Z" fill="#c4961f" stroke="#8a640f" stroke-width="3" stroke-linejoin="round"/><path d="M-26,-2C-40,4 -52,8 -58,14C-62,70 -62,130 -62,186Q0,196 62,186C62,130 62,70 58,14C52,8 40,4 26,-2Q0,16 -26,-2Z" fill="#e8b830" stroke="#8a640f" stroke-width="3" stroke-linejoin="round"/><path d="M-46,24V176M-32,18V180M32,18V180M46,24V176" stroke="#c4961f" stroke-width="2.500" opacity=".7"/><path d="M-28,-6Q0,16 28,-6L30,4Q0,26 -30,4Z" fill="#f7d468" stroke="#8a640f" stroke-width="2.500"/><path d="M-62,174Q0,184 62,174V188Q0,198 -62,188ZM-101,136L-65,140V152L-101,148ZM101,136L65,140V152L101,148Z" fill="#f7d468" stroke="#8a640f" stroke-width="2.500"/><g transform="translate(0,98) scale(.98)">' + MOOSE + '</g>';
/* A knitted hat: the middle of its brim at 0,0, 140 wide. */
const HAT = '<path d="M-66,-4C-72,-62 -34,-88 0,-88C36,-88 72,-62 66,-4Z" fill="#3f8a5c" stroke="#1f4f33" stroke-width="3"/><path d="M-44,-10C-46,-48 -28,-74 -12,-84M-20,-8C-22,-50 -8,-76 -2,-86M6,-8C8,-50 6,-76 2,-86M30,-8C32,-48 22,-74 10,-85M52,-10C50,-44 36,-72 18,-82" fill="none" stroke="#2c6a45" stroke-width="4" stroke-linecap="round"/><path d="M-50,-34C-44,-60 -26,-74 -10,-78" fill="none" stroke="#8fd0a6" stroke-width="6" stroke-linecap="round" opacity=".6"/><rect x="-72" y="-16" width="144" height="32" rx="15" fill="#4fa06e" stroke="#1f4f33" stroke-width="3"/><path d="' + Array.from({ length: 11 }, (_, i) => "M" + (-60 + i * 12) + ",-11V11").join("") + '" stroke="#2c6a45" stroke-width="3" stroke-linecap="round"/><circle cy="-96" r="21" fill="#f3ead6" stroke="#b9a986" stroke-width="3" stroke-dasharray="6 4"/>';
/* The receipt in a hand; the fingers hold its lower end at 0,0. */
const BON = '<g transform="translate(-26,-92)"><path d="M0,0l6.500,5l6.500,-5l6.500,5l6.500,-5l6.500,5l6.500,-5l6.500,5l6.500,-5V98H0Z" fill="#fffdf6" stroke="#a9a08c" stroke-width="2"/><path d="M12,16H40M8,30H30M36,30H46M8,42H26M36,42H46M8,56H46" stroke="#5b6470" stroke-width="3"/><path d="M10,68v14M15,68v14M19,68v14M25,68v14M29,68v14M35,68v14M40,68v14" stroke="#3a4048" stroke-width="2.500"/></g>';

/* ---- laid over the picture ---- */

const tick = (yes) => '<circle r="30" fill="' + (yes ? GREEN : RED) + '"/>' + (yes ? '<path d="M-14,1L-4,12L15,-11" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-11,-11L11,11M11,-11L-11,11" stroke="#fff" stroke-width="8" stroke-linecap="round"/>');
const TAPE = '<g transform="translate(0,-28)"><g transform="translate(0,-54) scale(.5)">' + JUMPER + '</g><path d="M-62,56H62" stroke="#3a4048" stroke-width="4"/><path d="M-62,46V66M62,46V66" stroke="#3a4048" stroke-width="4" stroke-linecap="round"/><path d="M-52,60L-62,56L-52,52M52,60L62,56L52,52" fill="none" stroke="#3a4048" stroke-width="4"/></g>';
const GLASS = '<g transform="translate(0,-22)"><rect x="-54" y="-74" width="108" height="142" rx="50" fill="#dbe8ee" stroke="#9a6a40" stroke-width="9"/><g transform="translate(0,-20) scale(.42)">' + JUMPER + '</g><circle cy="-42" r="17" fill="#c58d66"/><path d="M-17,-42Q-16,-62 0,-62Q16,-62 17,-42Q8,-52 -17,-42Z" fill="#2a1814"/></g>';
const HEART = '<g transform="translate(0,-28)"><path d="M0,58C-70,14 -66,-46 -30,-48C-12,-48 -2,-34 0,-24C2,-34 12,-48 30,-48C66,-46 70,14 0,58Z" fill="#d6455a" stroke="#8f2438" stroke-width="4"/><g transform="translate(0,2) scale(.72)">' + MOOSE + '</g></g>';
const question = (k, x, art, verb, sub, yes) => '<g data-s="' + k + '"><g transform="translate(' + x + ',0)"><rect x="-128" y="-122" width="256" height="284" rx="20" fill="#fffdf8"/>' + art + '<text y="82" font-size="32" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>' + verb + '</text><text y="112" font-size="21" text-anchor="middle" fill="#6b7480" ' + FONT + '>' + sub + '</text><g transform="translate(92,-88)">' + tick(yes) + '</g></g></g>';
const verdict = (key, name, tone, a) => '<g data-s="' + key + '"><rect x="-116" y="-198" width="232" height="58" rx="16" fill="' + tone + '" stroke="#fff" stroke-width="4"/><text y="-158" font-size="34" text-anchor="middle" fill="#fff" ' + FONT + '>' + name + '</text>' + question(key + "1", -272, TAPE, a[0] ? "passt" : "passt nicht", "die Größe", a[0]) + question(key + "2", 0, GLASS, a[1] ? "steht" : "steht nicht", "das Aussehen", a[1]) + question(key + "3", 272, HEART, a[2] ? "gefällt" : "gefällt nicht", "der Geschmack", a[2]) + '</g>';
const BIGBON = '<g data-s="bigbon"><g transform="rotate(-2)"><path d="M-200,-250' + "l20,14l20,-14".repeat(10) + "V250" + "l-20,-14l-20,14".repeat(10) + 'Z" fill="#fffdf6" stroke="#b5ab95" stroke-width="3"/><g fill="#2a3038" ' + MONO + '><text y="-186" font-size="34" text-anchor="middle">MODE KNOPF</text><path d="M-170,-166H170" stroke="#2a3038" stroke-width="3" stroke-dasharray="9 7"/><g data-s="bonhat"><rect x="-182" y="-144" width="364" height="104" rx="12" fill="#cfe9d6"/></g><text x="-166" y="-102" font-size="34">1 Mütze</text><text x="-166" y="-60" font-size="30">  grün</text><text x="166" y="-102" font-size="32" text-anchor="end">14,90</text><path d="M-170,-20H170" stroke="#2a3038" stroke-width="3" stroke-dasharray="9 7"/><text x="-166" y="22" font-size="32">Summe</text><text x="166" y="22" font-size="32" text-anchor="end">14,90</text><g data-s="bontime"><rect x="-182" y="42" width="364" height="60" rx="12" fill="#ffe2a0"/></g><text y="83" font-size="31" text-anchor="middle">29.12.  10:00 Uhr</text></g><path d="' + [0, 9, 15, 26, 31, 42, 50, 56, 68, 73, 84, 92, 98, 110, 116, 127, 133, 145, 152, 160].map((x) => "M" + (x * 1.7 - 136) + ",124V196").join("") + '" stroke="#2a3038" stroke-width="6"/></g><g data-s="nojumper"><g transform="translate(330,-70)"><rect x="-104" y="-104" width="208" height="222" rx="22" fill="#fffdf8"/><g transform="translate(0,-74) scale(.86)">' + JUMPER + '</g><path d="M-78,-78L78,92" stroke="' + RED + '" stroke-width="15" stroke-linecap="round"/></g></g><g data-s="yeshat"><g transform="translate(330,150)"><rect x="-104" y="-88" width="208" height="176" rx="22" fill="#fffdf8"/><g transform="translate(0,46) scale(.92)">' + HAT + '</g></g></g></g>';

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + '</defs><g data-s="world">' + room.ROOM + him.back + her.back + room.TABLE +
      '<g data-s="bagIn"><g transform="translate(-4,-126) scale(.6)">' + JUMPER + '</g></g><g data-s="bag">' + room.BAG + '</g>' + him.armF + '<g data-s="jumper">' + JUMPER + '</g><g data-s="hisBon">' + BON + '</g><g data-s="hisHat"><g transform="scale(.8)">' + HAT + '</g></g><g data-s="herBon">' + BON + '</g>' + her.armF + him.armN + her.armN + room.GLOW + '<g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#1c1622"/>' + BIGBON + verdict("no", "Jonas", "#426485", [1, 0, 0]) + verdict("yes", "Lena", "#96405a", [0, 1, 1]) + '<rect data-s="cut" width="1280" height="720" fill="#1c1622"/>';
}

export const sounds = (T) => {
  const at = T.at, end = T.end, after = end(15) + .5;
  return { beds: [["foyer", 0, T.duration, .07]],
    cues: [["bell", .15, .16], ["paper", at(2, 4), .25], ["dot", at(4, 1), .3], ["dot", at(4, 5), .3], ["dot", at(4, 10), .3], ["paper", at(6) - .5, .4], ["paper", at(8, 0), .2], ["paper", at(9) - .5, .3], ["dot", at(9, 9), .3], ["dot", at(11, 4), .3], ["paper", at(12, 2), .3], ["grass", end(12) + .75, .25], ["paper", at(15) + .1, .25], ["dot", at(15, 4), .3], ["dot", at(15, 8), .3], ["dot", at(15, 13), .3], ["bell", after + 1.2, .16]] };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);

  const REST = [70, 256], RESTF = [130, 236], TALK = [56, 112], TALKF = [208, 96];
  const HOLDN = [92, 98], HOLDF = [204, 92];                     // the jumper by its shoulders
  const lift = at(6) - .55, down = at(8) - .3, bon = at(8, 11) - .5, take = end(8) + .45, grab = at(10, 6), reach = at(12, 2), pass = end(12) + .3, wear = pass + .75, give = at(15, 2), eve = end(15) + .7;

  const him = {
    x: track(400, []), y: track(225, []), sit: track(0, []),
    lean: track(2, [[at(1, 7), -3, .3], [at(2), 4, .3], [at(2, 7), 1, .4], [at(4), -3, .2], [at(4, 4), 3, .3], [end(4), 0, .4], [lift, 5, .3], [at(6, 2), 0, .4], [at(6, 8), -4, .4], [down, 4, .4], [at(8, 5), 0, .4], [bon, 4, .3], [take + .3, 0, .4], [at(9, 5), -3, .4], [at(9, 9), -8, .25], [at(10), 6, .15], [grab, 9, .3], [end(10), 3, .4], [at(11, 6), -5, .3], [at(12), 2, .3], [reach, 7, .4], [pass - .2, 6, .3], [wear, -1, .5], [at(14), 4, .2], [at(14, 4), 0, .3], [at(14, 11), -3, .4], [at(15), 0, .3], [give, 4, .3], [end(15), 1, .4], [eve, 1, 0]]),
    tilt: track(4, [[at(1, 2), 7, .3], [at(1, 9), -5, .3], [at(2), -6, .2], [at(2, 4), 5, .3], [at(2, 8), -4, .3], [at(3), 4, .3], [at(4), -8, .15], [at(4, 4), 7, .3], [at(4, 9), -8, .3], [at(5), 4, .3], [at(6), -4, .3], [at(6, 2), 7, .3], [at(6, 8), -7, .3], [at(6, 14), 6, .3], [at(7), -5, .3], [at(8), -7, .2], [at(8, 2), 5, .3], [at(8, 8), -4, .3], [at(9), 6, .3], [at(9, 9), -10, .2], [at(10), -9, .12], [at(10, 3), 7, .3], [at(10, 7), -7, .3], [at(11), 3, .3], [at(11, 6), 9, .3], [at(12), -6, .2], [at(12, 2), 7, .3], [at(12, 7), -4, .3], [wear + .3, 7, .4], [at(14), -7, .2], [at(14, 2), 6, .3], [at(14, 4), -5, .3], [at(14, 11), 9, .3], [at(15), -4, .3], [at(15, 13), 6, .3], [eve, 5, 0], [eve + 2, -4, .4]]),
    turn: track(.75, []), lookX: track(.8, [[at(10, 1), .5, .2], [at(10, 5), .8, .2], [at(11, 6), .1, .3], [at(12), .8, .2]]),
    lookY: track(0, [[at(2, 4), .8, .3], [at(2, 8), 0, .3], [at(4, 9), .5, .3], [end(4), 0, .3], [lift - .1, .8, .25], [at(6, 5), .1, .3], [at(6, 8), .8, .3], [at(6, 14), 0, .3], [down, .8, .3], [at(8, 3), 0, .3], [bon - .5, .8, .3], [bon + .4, 0, .3], [at(10, 1), .6, .2], [at(10, 5), .2, .2], [at(11, 6), .6, .3], [at(12), 0, .2], [reach, .9, .3], [pass - .3, .2, .3], [wear, -.2, .3], [at(14, 11), .8, .3], [at(15), 0, .3], [give, .7, .3], [give + .6, 0, .3]]),
    brow: track(.8, [[at(1, 7), 1.4, .3], [at(2, 1), .8, .3], [at(4), 1.5, .15], [at(4, 4), 1, .3], [at(4, 9), .4, .3], [at(6), .7, .3], [at(6, 8), 1.5, .3], [at(7, 1), 1.4, .3], [at(8), 1.6, .15], [at(8, 5), .9, .3], [at(9, 5), 1.4, .3], [at(9, 9), 2, .15], [at(10, 3), 1.3, .3], [at(11, 6), 1.7, .3], [at(12), 1.1, .3], [wear + .2, 1.5, .3], [at(14, 4), 1, .3], [at(14, 11), 1.6, .3], [at(15), 1.4, .3], [at(15, 13), 1.8, .3], [eve, 1, 0]]),
    frown: track(-.3, [[at(4, 4), .1, .3], [at(4, 9), .7, .3], [end(4), 0, .3], [at(6, 2), .5, .3], [at(7), -.2, .3], [at(9, 9), -.9, .2], [at(10, 5), -.3, .3], [at(12), -.4, .3], [at(14, 11), -.6, .3], [at(15), -.3, .3]]),
    smile: track(.6, [[at(1, 7), .2, .3], [at(2), .7, .3], [at(4), .4, .2], [at(4, 4), -.2, .3], [at(4, 9), -.6, .3], [at(6), -.2, .3], [at(6, 8), -.5, .3], [at(7, 1), .1, .3], [at(8), 1.1, .2], [at(9, 5), .3, .3], [at(9, 9), -.6, .15], [at(10, 5), -.2, .3], [at(11, 6), .1, .3], [at(12), .9, .3], [wear + .2, 1.3, .3], [at(14, 4), .2, .4], [at(14, 11), -.2, .3], [at(15), .2, .3], [give + .3, .6, .3], [at(15, 13), 1.2, .3], [eve, 1.1, 0]]),
    eyes: track(1, [[at(4), 1.2, .15], [at(4, 9), .85, .3], [at(5), 1, .3], [at(9, 9), 1.35, .1], [at(10, 5), 1.1, .3], [at(12), 1, .3], [wear + .2, 1.15, .2], [at(14, 4), 1, .3], [at(15, 13), 1.15, .2], [eve, .95, 0]]),
    handN: track(REST, [[at(2), TALK, .3], [at(2, 4), REST, .5], [at(4), TALK, .2], [at(4, 9), [48, 96], .3], [end(4), REST, .5], [lift, HOLDN, .5], [down, REST, .5], [at(8, 1), TALK, .2], [at(8, 8), REST, .5], [at(10), [50, 92], .15], [at(10, 5), REST, .5], [at(12, 0), [50, 110], .2], [reach, REST, .4], [at(14), [50, 100], .2], [at(14, 4), REST, .5], [at(14, 11), [54, 112], .3], [end(14), REST, .5], [eve, REST, 0]]),
    handF: track(RESTF, [[at(2), TALKF, .3], [at(2, 4), [200, 170], .4], [end(2) - .2, RESTF, .5], [at(4), [204, 86], .2], [at(4, 4), [214, 106], .3], [at(4, 9), [198, 74], .3], [end(4), RESTF, .5], [lift, [196, 200], .25], [lift + .25, HOLDF, .5], [down, [200, 190], .45], [down + .5, RESTF, .4], [bon - .45, [150, 246], .3], [bon, [222, 116], .4], [take - .1, [236, 118], .2], [take + .3, RESTF, .5], [at(10), [206, 78], .15], [grab, [240, 112], .3], [end(10) + .1, [214, 150], .4], [at(11, 6), RESTF, .5], [reach, [190, 206], .4], [reach + .5, [206, 112], .5], [pass, [238, 96], .3], [wear, RESTF, .6], [at(14), [212, 76], .2], [at(14, 4), [200, 110], .3], [at(14, 11), [206, 178], .4], [end(14) + .1, RESTF, .4], [give - .2, [206, 176], .4], [end(15), RESTF, .5], [eve, RESTF, 0]])
  };

  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(1, [[at(1), 5, .3], [at(1, 7), 2, .4], [at(2, 4), 4, .4], [at(3), 4, .3], [at(4, 4), 0, .4], [at(5), 1, .3], [at(5, 7), 7, .25], [at(6, 5), 3, .4], [at(6, 11), 7, .3], [at(7), 2, .3], [at(7, 7), 5, .3], [take - .2, 6, .3], [take + .5, 2, .4], [at(9, 2), 5, .3], [at(9, 9), -2, .3], [grab, -7, .25], [at(11), 0, .3], [at(11, 6), 7, .3], [at(12), 2, .4], [pass, 5, .3], [wear, 0, .4], [at(13, 2), 2, .3], [at(13, 7), 5, .3], [at(14), 0, .4], [at(15), 7, .2], [give + .5, 0, .5], [eve, 1, 0]]),
    tilt: track(4, [[at(1), -6, .3], [at(1, 2), 6, .3], [at(1, 8), -5, .3], [at(2, 4), 6, .3], [at(3), 7, .3], [at(3, 2), -4, .3], [at(4, 4), 5, .4], [at(5), -5, .3], [at(5, 4), 6, .3], [at(5, 7), 9, .2], [at(6, 5), 2, .3], [at(6, 11), 9, .3], [at(7), 7, .2], [at(7, 2), -6, .3], [at(7, 7), 5, .3], [at(8, 5), 2, .3], [at(9), 9, .2], [at(9, 2), -4, .3], [at(9, 7), 7, .3], [at(10), -6, .2], [at(11), 7, .3], [at(11, 6), -8, .3], [at(11, 9), 6, .3], [at(12), 3, .3], [at(12, 0), -6, .3], [pass, 5, .3], [wear, 0, .3], [at(13), 8, .2], [at(13, 2), -6, .3], [at(13, 7), 9, .3], [at(14, 1), 4, .4], [at(15), -6, .2], [at(15, 2), 6, .3], [at(15, 6), -4, .3], [at(15, 9), 8, .3], [at(15, 13), -4, .3], [eve, 7, 0], [eve + 1.8, -6, .5]]),
    turn: track(.75, []), lookX: track(.8, []),
    lookY: track(0, [[at(2, 4), .6, .3], [at(3), 0, .3], [lift + .3, .5, .3], [at(7, 3), 0, .3], [take - .2, .5, .3], [at(9), .9, .2], [at(9, 9) + .3, 0, .4], [at(10, 5), .3, .2], [at(11), .8, .15], [at(11, 6), 0, .3], [reach + .4, .5, .3], [wear, 0, .3], [at(13, 2), -.6, .3], [at(13, 6), 0, .3], [give, .6, .3], [at(15, 3), 0, .4], [eve, .9, 0], [eve + 1.6, 0, .4]]),
    brow: track(.6, [[at(1), 1.2, .3], [at(1, 8), 1.5, .3], [at(3), 1.4, .2], [at(4, 9), 1.2, .3], [at(5, 7), 1.4, .2], [lift + .5, 1.9, .3], [at(7), 1, .3], [at(7, 7), 1.3, .3], [at(9), .4, .3], [at(9, 7), 1.8, .3], [at(10), 1.6, .3], [at(11), 1.3, .3], [at(11, 6), 1.8, .2], [at(12, 1), 1.9, .3], [at(13), 1.8, .2], [at(13, 7), 1.4, .3], [at(14, 4), .9, .4], [at(15), 1.4, .2], [at(15, 13), 1.6, .3], [eve, 1, 0]]),
    frown: track(-.3, [[at(1, 8), .1, .3], [at(3), -.2, .3], [at(5), -.4, .3], [at(9), .7, .3], [at(9, 7), 0, .3], [at(11), .2, .3], [at(11, 6), -.2, .3], [at(12, 1), -.9, .3], [at(14), -.4, .3]]),
    smile: track(.8, [[at(1, 8), .5, .3], [at(2, 5), .3, .3], [at(4, 9), .1, .3], [at(5), .6, .3], [lift + .5, 1.2, .3], [at(7, 5), .7, .3], [at(9), -.2, .3], [at(9, 7), .3, .3], [at(10), .8, .3], [at(11, 6), .7, .3], [at(12, 1), 1, .3], [at(13), 1.3, .2], [at(14, 4), .8, .3], [at(15), 1.1, .2], [at(15, 13), 1.4, .3], [eve, 1.3, 0]]),
    eyes: track(1, [[lift + .5, 1.25, .2], [at(7), 1, .3], [at(9), .8, .3], [at(9, 7), 1.2, .2], [at(11), .95, .3], [at(12, 1), 1.25, .2], [at(13, 2), .9, .3], [at(13, 7), 1.05, .3], [eve, .95, 0]]),
    handN: track(REST, [[at(1), TALK, .3], [at(1, 7), REST, .5], [at(3), [58, 124], .3], [end(3), REST, .5], [at(5, 1), TALK, .3], [end(5), REST, .5], [at(7), [54, 104], .3], [at(7, 5), REST, .5], [at(9, 6), [100, 150], .4], [end(9) + .2, REST, .4], [at(11, 6), [56, 116], .3], [end(11), REST, .5], [wear, [50, 74], .4], [wear + .9, REST, .5], [at(13, 7), [48, 100], .3], [end(13), REST, .5], [at(15, 5), [54, 116], .3], [end(15), REST, .5], [eve, REST, 0]]),
    handF: track(RESTF, [[at(1), TALKF, .3], [at(1, 5), [196, 116], .3], [end(1), RESTF, .5], [at(3), [200, 100], .3], [end(3), RESTF, .5], [at(5), [204, 104], .3], [at(5, 7), [216, 88], .25], [end(5), RESTF, .5], [at(6, 11), [180, 84], .35], [at(7), [218, 84], .2], [at(7, 5), [200, 112], .3], [at(7, 9), RESTF, .5], [take - .3, [234, 118], .3], [take + .2, [196, 92], .45], [at(10, 5), [184, 70], .25], [at(11), [194, 92], .3], [at(12, 0), [190, 150], .5], [at(12, 6), RESTF, .4], [pass - .1, [236, 100], .3], [pass + .35, [150, 20], .4], [wear + .4, [170, 60], .3], [wear + .9, RESTF, .5], [at(13, 7), [196, 90], .3], [end(13), RESTF, .5], [at(15), [222, 92], .2], [give + .1, [226, 130], .4], [at(15, 5), [196, 96], .4], [at(15, 9), [206, 78], .3], [end(15), RESTF, .4], [eve, RESTF, 0], [eve + 1.4, [180, 84], .5], [eve + 3.4, RESTF, .6]])
  };

  const camera = track([640, 330, 1.02], [
    [.2, [650, 320, 1.12], 1.8], [at(1) - .12, [850, 260, 1.45], .8], [at(2) - .12, [440, 270, 1.45], 0], [at(2, 4), [520, 330, 1.35], .9], [at(3) - .12, [860, 255, 1.6], 0], [at(4) - .12, [430, 260, 1.5], 0], [at(5) - .12, [850, 260, 1.5], 0], [lift - .15, [510, 310, 1.35], 0], [at(6, 8), [540, 300, 1.5], 1.2],
    [at(7) - .12, [850, 258, 1.5], 0], [at(8) - .12, [440, 265, 1.45], 0], [bon - .1, [600, 290, 1.32], .5], [at(9) - .1, [830, 260, 1.5], .4], [at(10) - .12, [440, 250, 1.6], 0], [at(10, 5), [630, 270, 1.35], .5], [at(11) - .12, [840, 258, 1.5], 0], [at(12) - .12, [450, 265, 1.5], 0], [reach + .2, [560, 300, 1.35], .7], [pass + .1, [740, 270, 1.4], .6], [wear + .5, [850, 190, 1.5], .7],
    [at(14) - .12, [440, 260, 1.5], 0], [at(14, 11), [500, 310, 1.4], .8], [at(15) - .1, [760, 236, 1.35], .3], [eve, [860, 200, 1.5], 0], [eve + .6, [660, 300, 1.08], 3.2]
  ]);

  const pulse = (from, to, over = .3) => track(0, [[from, 1, over], [to, 0, .25]]), from = (t, over = .25) => track(0, [[t, 1, over]]);
  const no = pulse(at(4, 1) - .25, end(4) + .55), nos = [at(4, 1), at(4, 5), at(4, 10)].map((t) => from(t - .05)), yes = pulse(at(15, 4) - .3, end(15) + .3), yess = [at(15, 4), at(15, 8), at(15, 13)].map((t) => from(t - .05));
  const big1 = pulse(at(9, 2) - .05, end(9) + .25), big2 = pulse(at(11) - .02, at(11, 6) - .15), nojumper = from(at(9, 5) - .1), yeshat = from(at(9, 9) - .1), cut = track(0, [[eve - .3, 1, .28], [eve + .02, 0, .5]]);
  const labels = [
    { at: at(2, 5) + .15, text: "der Pullover", x: 596, y: 372, up: true, until: 1.3 }, { at: at(6, 11) - .05, text: "der Elch", x: 553, y: 454, up: false, until: 1.5 }, { at: bon + .45, text: "der Kassenbon", x: 640, y: 236, up: true, until: 1.2 }, { at: reach + 1, text: "die Mütze", x: 632, y: 226, up: true, until: 1.4 }
  ];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), alive = room.alive(n, api.calm);
  const worn = '<g transform="translate(5,-66) rotate(-3) scale(.98)">' + HAT + '</g>', print = '<g transform="translate(-2,140) scale(1.15)">' + MOOSE + '</g>'; let state = "";
  const see = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const between = (t, a, b) => t >= a && t < b, appear = (key, v) => { see(key, v > .01); n[key].setAttribute("opacity", f(v)); };

  return function render(t) {
    alive(t);
    const evening = t >= eve, clothes = (t >= wear ? "h" : "") + (evening ? "j" : "");
    if (clothes !== state) { state = clothes; dress(svg, "Lena", { hat: t >= wear ? worn : "", top: evening ? YELLOW : null, print: evening ? print : "" }); }
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z, x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh - 40, Math.min(720 - hh, cy))      // a little room for the bobble on her hat;
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    const holding = between(t, lift + .25, down + .4), hisBon = between(t, bon - .2, take), herBon = between(t, take, grab + .3), again = between(t, grab + .3, at(11, 6) + .3), hisHat = between(t, reach + .45, pass + .3), herHat = between(t, pass + .3, wear);
    a.gripN = holding ? "hold" : "open"; a.gripF = holding || hisBon || again || hisHat ? "hold" : between(t, at(14, 11), end(14)) ? "point" : "open";
    b.gripF = herBon || herHat ? "hold" : between(t, at(6, 11), at(7, 4)) ? "point" : "open"; b.gripN = between(t, at(9, 6) + .2, end(9) + .2) ? "point" : "open";
    const ha = poseHim(a), hb = poseHer(b);

    const inBag = t < lift + .25 || (t >= down + .4 && !evening);
    see("bag", !evening); see("bagIn", inBag); move("bag", 600, 516); move("bagIn", 600, 516);
    see("jumper", holding); if (holding) move("jumper", (ha.N[0] + ha.F[0]) / 2 + 6, (ha.N[1] + ha.F[1]) / 2 - 12, " rotate(" + f(Math.sin(t * 2.2) * 1.6) + ")");
    see("hisBon", hisBon || again); move("hisBon", ha.F[0] + 20, ha.F[1] - 6, " rotate(8)"); see("herBon", herBon); move("herBon", hb.F[0] - 20, hb.F[1] - 6, " rotate(-8)");
    see("hisHat", hisHat || herHat); if (herHat) move("hisHat", hb.F[0] - 14, hb.F[1] - 8); else move("hisHat", ha.F[0] + 26, ha.F[1] - 14);

    /* laid over the picture */
    const over = (key, v, px, py, size) => { appear(key, v); move(key, px, py, " scale(" + f(size * (.86 + .14 * v)) + ")"); };
    const v1 = no(t), v2 = yes(t), g = Math.max(big1(t), big2(t)), dark = Math.max(v1, v2, g);
    see("dim", dark > .01); n.dim.setAttribute("opacity", f(dark * .6));
    over("no", v1, 640, 390, 1.32); over("yes", v2, 640, 390, 1.32); nos.forEach((q, i) => appear("no" + (i + 1), q(t))); yess.forEach((q, i) => appear("yes" + (i + 1), q(t)));
    const later = t > at(10); over("bigbon", g, later ? 640 : 520, 366, 1.2); appear("nojumper", later ? 0 : nojumper(t)); appear("yeshat", later ? 0 : yeshat(t)); see("bonhat", !later && t >= at(9, 7)); see("bontime", later);
    appear("cut", cut(t));
    n.label.innerHTML = labels.filter((l) => between(t, l.at, l.at + l.until)).map((l) => api.label(l, t - l.at, z, l.until)).join("");
  };
}
