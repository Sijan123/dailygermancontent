/*
 * Halb acht.
 *
 * Two clocks show the two meanings of the same words, and a third one fills up the eighth
 * hour. The tickets then turn it all round: the person who was right came too early.
 */

import { figure, puppet } from "../engine/cast.js";
import { track } from "../engine/timeline.js";
import * as room from "../engine/places/cinema.js";

export const gaps = { 1: 2.2, 2: .5, 3: .5, 4: .4, 5: .4, 6: .5, 7: .8, 8: .5, 9: .8, 10: .5, 11: .7, 12: .9, 13: .6, 14: .6, 15: .7 };
export const tail = 6;
export const extras = [];
export const words = [
  ["um halb acht", "at half past seven, 7:30"], ["Viertel nach acht", "quarter past eight, 8:15"], ["zu früh, pünktlich, zu spät", "early, on time, late"], ["seit halb acht", "since half past seven"], ["bis halb neun", "until half past eight"], ["anfangen", "to begin, to start"],
  ["die Karte, die Karten", "ticket, tickets"], ["Wie peinlich!", "How embarrassing!"], ["Das tut mir wirklich leid.", "I'm really sorry."], ["Zeig mal!", "Let me see!"]
];

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';
const BLUE = "#2f5d8a", RED = "#a8405c";

/* ---- things ---- */

/* Two tickets, held at 0,0, their lower left corner. */
const slip = (r, tone) => '<g transform="rotate(' + r + ')"><path d="M-6,6V-50H92V-32A8,8 0 0 0 92,-14V6Z" fill="' + tone + '" stroke="#a5742c" stroke-width="2" stroke-linejoin="round"/><path d="M4,-42H82V-30H4Z" fill="#c9443f"/><path d="M4,-20H52M4,-10H40" stroke="#8a5f3d" stroke-width="4"/><path d="M68,-48V4" stroke="#a5742c" stroke-width="2" stroke-dasharray="4 4"/></g>';
const TICKETS = slip(-16, "#ecd9a6") + slip(-4, "#fff3cf");
const crumbs = [[-62, 3], [-44, 9], [52, 7], [70, 1], [30, 12]].map(([x, y], i) => '<g transform="translate(' + x + "," + y + ") rotate(" + i * 70 + ') scale(.8)">' + room.KERNEL + '</g>').join("");

/* ---- laid over the picture ---- */

const MESSAGE = '<g data-s="message"><rect x="-216" y="-92" width="432" height="184" rx="26" fill="#1c2436" stroke="#fff" stroke-width="5"/><circle cx="-172" cy="-52" r="21" fill="' + RED + '"/><text x="-172" y="-43" font-size="25" text-anchor="middle" fill="#fff" ' + FONT + '>L</text><text x="-138" y="-43" font-size="25" fill="#fff" ' + FONT + '>Lena</text><path d="M-190,-14H176Q190,-14 190,0V56Q190,70 176,70H-176L-198,80L-190,56Z" fill="#fff"/><text x="-172" y="37" font-size="24" fill="#1f2a3c" ' + FONT + '>Wir treffen uns <tspan fill="#c4570c">um halb acht</tspan>!</text></g>';
const card = (key, x, who, tone, time) => '<g data-s="' + key + '"><g transform="translate(' + x + ',0)"><rect x="-150" y="-186" width="300" height="372" rx="22" fill="#fffdf8"/><path d="M-150,-130V-164Q-150,-186 -128,-186H128Q150,-186 150,-164V-130Z" fill="' + tone + '"/><text y="-148" font-size="29" text-anchor="middle" fill="#fff" ' + FONT + '>' + who + '</text><circle cy="-10" r="107" fill="' + tone + '"/><g transform="translate(0,-10)">' + room.dial(key) + '</g><text y="154" font-size="44" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + time + '</text></g></g>';
const CROSS = '<g data-s="cross"><g transform="translate(-72,-120)"><circle r="38" fill="#c9302c" stroke="#fff" stroke-width="6"/><path d="M-14,-14L14,14M14,-14L-14,14" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g></g>';
const TICK = '<g data-s="tick"><g transform="translate(272,-120)"><circle r="38" fill="#2f7d46" stroke="#fff" stroke-width="6"/><path d="M-17,1L-4,14L18,-13" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
const plate = (key, y, text, w) => '<g data-s="' + key + '"><rect x="' + -w / 2 + '" y="' + (y - 34) + '" width="' + w + '" height="68" rx="16" fill="#1f2a3c" stroke="#fff" stroke-width="5"/><text y="' + (y + 14) + '" font-size="42" text-anchor="middle" fill="#fff" ' + FONT + '>' + text + '</text></g>';
const COMPARE = '<g data-s="compare">' + card("late", -172, "Jonas denkt", BLUE, "8:30") + card("right", 172, "Lena meint", RED, "7:30") + CROSS + TICK + plate("title", -244, "halb acht", 280) + '</g>';
/* The eighth hour: a dial that fills from seven to eight. */
const HOUR = '<g data-s="hour"><rect x="-330" y="-190" width="660" height="380" rx="26" fill="#fffdf8"/><g transform="translate(-168,0)"><circle r="147" fill="' + RED + '"/><g transform="scale(1.36)">' + room.dial("hour") + '</g></g><path data-s="fill" fill="#f0a03c" opacity=".55"/>' +
  '<g transform="translate(150,0)"><text y="-128" font-size="30" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>die achte Stunde</text><path d="M-46,-94V96Q-46,112 -30,112H30Q46,112 46,96V-94" fill="#eef2f4"/><path data-s="level" fill="#f0a03c"/><path d="M-46,-94V96Q-46,112 -30,112H30Q46,112 46,96V-94" fill="none" stroke="#1f2a3c" stroke-width="6" stroke-linecap="round"/><path d="M50,8H66M50,-94H66M50,110H66" stroke="#1f2a3c" stroke-width="5" stroke-linecap="round"/><g font-size="27" fill="#1f2a3c" ' + FONT + '><text x="76" y="-84">8:00</text><text x="76" y="120">7:00</text></g><g data-s="halfway"><text x="76" y="18" font-size="27" fill="#c46a12" ' + FONT + '>7:30</text><text y="158" font-size="33" text-anchor="middle" fill="#c46a12" ' + FONT + '>halb voll = halb acht</text></g></g></g>';
const BIGTICKET = '<g data-s="bigticket"><g transform="rotate(-3)"><path d="M-300,-140H300V-34A34,34 0 0 0 300,34V140H-300V34A34,34 0 0 0 -300,-34Z" fill="#fff3cf" stroke="#a5742c" stroke-width="4"/><path d="M-280,-122H280V-62H-280Z" fill="#c9443f"/><text x="-262" y="-80" font-size="33" fill="#fff" ' + FONT + '>Der Mond macht Urlaub</text><text x="262" y="-80" font-size="33" text-anchor="end" fill="#ffe08a" ' + FONT + '>Saal 1</text><g fill="#3a1d2c" ' + FONT + '><text x="-262" y="4" font-size="32">Sonntag, 27.12.</text><text x="-262" y="54" font-size="32">Beginn:</text></g><g data-s="begins"><rect x="-128" y="16" width="256" height="58" rx="12" fill="#ffd95e"/></g><text x="0" y="60" font-size="44" text-anchor="middle" fill="#3a1d2c" ' + FONT + '>20:30 Uhr</text><path d="M-262,108H262" stroke="#a5742c" stroke-width="3" stroke-dasharray="9 9"/></g><g data-s="nine"><g transform="translate(0,190)"><rect x="-190" y="-36" width="380" height="72" rx="16" fill="' + BLUE + '" stroke="#fff" stroke-width="5"/><text y="14" font-size="40" text-anchor="middle" fill="#fff" ' + FONT + '>= halb neun</text></g></g></g>';

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + '</defs><g data-s="world">' + room.ROOM + him.back + her.back + room.BAR +
      '<g data-s="empty"><g transform="translate(700,514)">' + crumbs + '</g><g data-s="tub">' + room.tub(false) + '</g></g><g data-s="full">' + room.tub(true, 1.5) + '</g>' + him.armF + '<g data-s="tickets">' + TICKETS + '</g>' + her.armF + him.armN + her.armN + '<g data-s="bite1">' + room.KERNEL + '</g><g data-s="bite2">' + room.KERNEL + '</g>' + room.GLOW + '<g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#1a1020"/>' + MESSAGE + COMPARE + HOUR + BIGTICKET + '<rect data-s="cut" width="1280" height="720" fill="#1a1020"/>';
}

export const sounds = (T) => {
  const at = T.at, end = T.end;
  return { beds: [["foyer", 0, T.duration, .17], ["wind", 0, 1.1, .3], ["wind", 1.1, 2.2, .1]],
    cues: [["door", .15, .3], ["clink", at(4, 5), .2], ["dot", at(5, 3), .4], ["dot", at(6, 2), .3], ["punch", at(6, 6), .35], ["dot", at(6, 9), .3], ["dot", at(6, 13), .35], ["pencil", at(8, 6), .2], ["dot", at(8, 7), .35], ["popcorn", at(10, 6), .35], ["paper", at(12), .4], ["dot", at(12, 7), .35], ["dot", at(13, 6), .4],
      ["popcorn", end(15) + 1.1, .5], ["crunch", end(15) + 2.6, .35], ["crunch", end(15) + 3.2, .3], ["crunch", end(15) + 4.2, .25]] };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [70, 256], RESTF = [130, 236], TALK = [56, 112], TALKF = [208, 96];
  const show = at(12) - .35, give = at(12, 4), serve = end(15) + .8;

  const him = {
    x: track(120, [[.35, 400, 1.7]]), y: track(225, []), sit: track(0, []),
    lean: track(6, [[1.6, 0, .5], [at(1), 4, .4], [at(1, 5), -3, .4], [at(2), 0, .3], [at(3), -5, .15], [at(3, 5), 3, .4], [at(4), -3, .3], [at(5), 4, .2], [at(5, 4), 1, .4], [at(5, 11), 6, .3], [at(6), -2, .3], [at(6, 9), -5, .3], [at(7), 5, .3], [at(7, 5), 0, .4], [at(8), 2, .5], [at(9), 3, .4], [at(9, 9), 6, .3], [at(10), 0, .3], [at(10, 6), 5, .4], [at(11), 5, .4], [at(11, 5), 8, .4], [at(12, 4), 4, .4], [at(13), -4, .15], [at(13, 5), 5, .3], [at(14), 0, .4], [at(15), -3, .3], [at(15, 4), 5, .4], [at(15, 13), 2, .3], [serve, 3, 0]]),
    tilt: track(0, [[at(1), -5, .3], [at(1, 4), 5, .3], [at(1, 9), -4, .3], [at(2), 5, .3], [at(2, 3), 9, .4], [at(3), -7, .15], [at(3, 7), 5, .3], [at(4, 5), -6, .3], [at(5), -5, .15], [at(5, 4), 6, .3], [at(5, 11), -4, .3], [at(6), 3, .3], [at(6, 9), -8, .3], [at(7), 10, .3], [at(7, 5), 4, .4], [at(8), 6, .4], [at(8, 9), -3, .4], [at(9), 6, .3], [at(9, 4), -6, .3], [at(9, 9), 5, .3], [at(10, 2), 2, .3], [at(10, 7), 8, .3], [at(11), 9, .3], [at(11, 5), 3, .3], [at(11, 8), -4, .3], [at(12, 4), 6, .3], [at(13), -8, .15], [at(13, 5), 5, .3], [at(13, 9), -4, .3], [at(14), 5, .3], [at(15), -7, .3], [at(15, 4), 5, .3], [at(15, 11), 7, .3], [serve, 6, 0], [serve + 2.4, -3, .4]]),
    turn: track(.75, [[at(3, 4), .5, .3], [at(4), .75, .3]]),
    lookX: track(.8, [[at(8, 0), .7, .3]]),
    lookY: track(0, [[at(3, 4), -.9, .25], [at(4), 0, .3], [at(6, 9), .1, .2], [at(7), .8, .25], [at(7, 5), 0, .3], [at(10, 7), .9, .3], [at(11), 0, .3], [at(11, 5), .5, .3], [at(12), .5, .3], [at(13), .5, .1], [at(13, 4), 0, .3], [serve, .9, 0], [serve + 2.3, 0, .3]]),
    brow: track(.6, [[at(1), 1, .3], [at(2, 3), 1.5, .3], [at(3), 1.8, .12], [at(3, 5), 1.1, .4], [at(4, 5), .6, .3], [at(5), .2, .2], [at(5, 2), 1, .3], [at(6), 1.1, .3], [at(6, 9), 1.8, .2], [at(7), 1.5, .2], [at(7, 5), .9, .4], [at(8), 1, .4], [at(9, 4), 1.7, .2], [at(9, 9), 1.2, .3], [at(10, 7), 1.7, .3], [at(11), 1.2, .3], [at(12, 5), 1.4, .3], [at(13), 1.9, .12], [at(13, 5), 1.4, .3], [at(14), 1, .4], [at(15), 1.1, .3], [serve, .8, 0]]),
    frown: track(0, [[at(3), -.3, .2], [at(4, 5), .3, .3], [at(5), .5, .15], [at(5, 11), .2, .3], [at(6, 9), -.4, .2], [at(7), -.9, .2], [at(8), -.2, .4], [at(9, 9), -.5, .3], [at(10, 7), -.8, .3], [at(11), -.9, .3], [at(12, 5), -.2, .3], [at(13), 0, .2]]),
    smile: track(.9, [[at(2, 3), .3, .3], [at(3), -.1, .2], [at(4, 5), -.1, .3], [at(5), .5, .2], [at(6), .2, .3], [at(6, 9), -.4, .3], [at(7), -.6, .2], [at(8), 0, .4], [at(9, 4), 1, .3], [at(9, 9), -.1, .4], [at(10, 7), -.6, .3], [at(11), -.6, .3], [at(11, 8), .3, .4], [at(13), .3, .1], [at(13, 5), 1, .3], [at(14), .9, .4], [at(15), 1.2, .3], [serve, 1.2, 0]]),
    eyes: track(.95, [[at(3), 1.3, .1], [at(3, 5), 1, .4], [at(6, 9), 1.25, .15], [at(7), .75, .25], [at(7, 5), .95, .3], [at(9, 4), 1.2, .15], [at(10), .95, .3], [at(10, 7), 1.2, .2], [at(11), .95, .3], [at(13), 1.35, .1], [at(13, 5), 1.05, .3], [at(15), .9, .3], [serve, .9, 0]]),
    handN: track([40, 200], [[1.5, REST, .5], [at(1), TALK, .35], [at(1, 5), [66, 134], .3], [end(1) + .1, REST, .5], [at(3), [58, 134], .2], [end(3), REST, .5], [at(5), [50, 120], .2], [at(5, 4), [60, 132], .4], [at(5, 11), [70, 140], .3], [end(5) + .1, REST, .5], [at(7), [50, 90], .3], [at(7, 2), [54, 84], .3], [at(7, 5), [58, 140], .4], [end(7), REST, .5], [at(9), [60, 128], .4], [end(9), REST, .5], [at(11), [38, 96], .3], [at(11, 5), REST, .4], [at(13), [52, 128], .2], [at(13, 9), [62, 116], .3], [end(13), REST, .4], [at(15), [40, 96], .3], [at(15, 4), REST, .4], [at(15, 11), [58, 120], .3], [serve, REST, 0]]),
    handF: track([110, 210], [[1.5, RESTF, .5], [at(1), TALKF, .35], [at(1, 5), [196, 118], .3], [at(1, 8), [214, 80], .3], [end(1) + .1, RESTF, .5], [at(3), [198, 100], .2], [at(3, 5), [212, 20], .4], [end(3), RESTF, .5], [at(5), [206, 86], .2], [at(5, 4), [190, 112], .4], [at(5, 11), [214, 66], .3], [end(5) + .1, RESTF, .5], [at(7, 5), [204, 100], .4], [end(7), RESTF, .5], [at(9, 4), [208, 80], .3], [at(9, 9), [218, 118], .3], [end(9), RESTF, .5], [at(11, 5), [222, 122], .35], [at(11, 8), [226, 132], .3], [end(11), [214, 160], .5], [give, RESTF, .5], [at(13), [200, 94], .2], [at(13, 5), [214, 108], .3], [end(13), RESTF, .4], [at(15, 4), [214, 88], .3], [at(15, 7), [196, 112], .3], [at(15, 11), [218, 100], .3], [serve, [210, 146], 0], [serve + 1.3, [176, 34], .6], [serve + 2.1, [210, 146], .6], [serve + 3.4, [176, 34], .6]])
  };

  const her = {
    x: track(890, []), y: track(225, []), sit: track(0, []),
    lean: track(-2, [[1.2, 0, .5], [at(2), -5, .15], [at(2, 2), 4, .3], [at(3), 0, .4], [at(4), 6, .2], [at(4, 5), 3, .3], [at(5), -3, .3], [at(6), 5, .2], [at(6, 9), 3, .3], [at(7), 0, .4], [at(8), 3, .4], [at(9), 0, .3], [at(10), -3, .2], [at(10, 4), 4, .3], [at(10, 10), -2, .4], [at(11), 0, .3], [show, 4, .4], [at(12, 5), 7, .3], [at(13), 3, .3], [at(14), -6, .15], [at(14, 2), 4, .4], [at(14, 9), 0, .3], [at(15), 0, .3], [at(15, 11), 3, .3], [serve, 3, 0]]),
    tilt: track(-3, [[at(1), 4, .4], [at(1, 7), -6, .3], [at(2), -8, .15], [at(2, 2), 5, .3], [at(3), 0, .3], [at(4), -6, .2], [at(4, 4), 5, .3], [at(5), -7, .3], [at(5, 11), 6, .4], [at(6), -7, .15], [at(6, 5), 6, .2], [at(6, 9), -4, .3], [at(7), 5, .4], [at(7, 7), 9, .4], [at(8), -4, .3], [at(8, 6), 6, .3], [at(9), 0, .3], [at(9, 4), 6, .3], [at(10), -6, .2], [at(10, 6), 6, .3], [at(10, 13), 9, .3], [at(11), -3, .3], [show, 8, .3], [at(12, 5), 13, .3], [at(13), 6, .3], [at(13, 4), 9, .3], [at(14), 11, .15], [at(14, 5), -5, .3], [at(14, 9), 8, .3], [at(15), 5, .3], [at(15, 11), -5, .3], [serve, 7, 0], [serve + 2.4, -5, .4]]),
    turn: track(.75, []), lookX: track(.8, []),
    lookY: track(0, [[.6, -.3, .3], [at(1), 0, .3], [at(7), .1, .3], [at(10, 7), .8, .3], [at(10, 9), 0, .3], [show, .8, .3], [at(12, 2), 0, .2], [at(12, 4), .9, .2], [at(13, 5), 0, .3], [at(14), .3, .2], [at(14, 5), 0, .3], [serve, .9, 0], [serve + 2.3, 0, .3]]),
    brow: track(.1, [[at(1, 7), 1.5, .3], [at(2), 1.8, .15], [at(2, 3), .5, .3], [at(3), .3, .3], [at(4), 1.1, .2], [at(4, 5), .3, .3], [at(5), .4, .3], [at(6), .8, .2], [at(6, 9), 1.3, .3], [at(7), .7, .4], [at(7, 6), 1.2, .3], [at(8), .8, .4], [at(9, 4), 1.1, .3], [at(10), .5, .2], [at(10, 13), 1.1, .3], [at(11), .6, .3], [at(12, 2), 1.2, .15], [at(12, 5), 1.8, .2], [at(13), 1.6, .3], [at(14), 1.7, .15], [at(14, 9), 1.2, .3], [at(15), 1, .4], [serve, .8, 0]]),
    frown: track(.5, [[at(1, 7), .2, .3], [at(2, 3), .9, .3], [at(3), .8, .3], [at(4, 5), 1, .3], [at(5), .8, .3], [at(6), .6, .3], [at(6, 9), .2, .3], [at(7), 0, .4], [at(9), 0, .3], [at(10), .6, .2], [at(10, 13), .3, .3], [at(11), .1, .4], [at(12, 5), -.2, .2], [at(14), -.9, .15], [at(14, 9), -.5, .3], [at(15), 0, .4]]),
    smile: track(-.5, [[at(1), -.2, .3], [at(1, 7), -.4, .3], [at(2, 3), -.6, .3], [at(4), -.4, .3], [at(5), -.5, .3], [at(6), -.1, .3], [at(6, 9), .3, .3], [at(7), .5, .5], [at(8), .7, .4], [at(9), .8, .4], [at(9, 9), .3, .3], [at(10), -.2, .2], [at(10, 13), .1, .3], [at(11), .4, .4], [at(12, 2), .1, .2], [at(12, 5), 0, .2], [at(14), -.6, .15], [at(14, 9), .3, .4], [at(15), .9, .4], [at(15, 11), 1.2, .3], [serve, 1.1, 0]]),
    eyes: track(.85, [[at(2), 1.25, .12], [at(2, 3), .9, .3], [at(4, 5), .8, .3], [at(6), 1, .2], [at(9), .95, .3], [at(10), .85, .3], [at(12, 2), 1.1, .15], [at(12, 5), 1.3, .15], [at(14), 1.3, .1], [at(14, 5), 1, .3], [serve, .9, 0]]),
    handN: track(REST, [[at(2), TALK, .2], [at(2, 5), [66, 138], .3], [end(2), REST, .5], [at(4), [58, 104], .2], [at(4, 5), [64, 134], .3], [end(4), REST, .5], [at(6), [50, 108], .2], [at(6, 9), [60, 126], .3], [end(6) + .2, REST, .5], [at(8), [58, 122], .3], [at(8, 9), [48, 140], .4], [end(8) + .2, REST, .5], [at(10), [50, 124], .3], [at(10, 6), REST, .4], [at(10, 11), [36, 118], .3], [end(10), REST, .5], [at(12, 5), [100, 176], .4], [end(12) + .1, REST, .5], [at(14), [50, 88], .2], [at(14, 5), [52, 112], .4], [end(14), REST, .5], [at(15, 13), [54, 122], .3], [end(15), REST, .3], [serve, REST, 0]]),
    handF: track(RESTF, [[at(2), TALKF, .2], [at(2, 5), [200, 112], .3], [end(2), RESTF, .5], [at(4), [206, 84], .2], [at(4, 5), [214, 104], .3], [end(4), RESTF, .5], [at(6), [198, 74], .2], [at(6, 9), [208, 98], .3], [end(6) + .2, RESTF, .5], [at(8), [204, 92], .3], [at(8, 9), [186, 112], .3], [at(8, 12), [222, 100], .3], [end(8) + .2, RESTF, .5], [at(10, 2), [200, 90], .3], [at(10, 6), [196, 128], .3], [end(10), RESTF, .5], [show - .1, [168, 226], .35], [show + .35, [208, 104], .5], [at(12, 4), [168, 92], .3], [end(13), [176, 118], .5], [at(14, 5), [190, 140], .4], [end(14), [186, 196], .5], [serve, [204, 150], 0], [serve + .7, [170, 30], .6], [serve + 1.6, [204, 150], .6], [serve + 2.8, [170, 30], .6], [serve + 3.8, [204, 150], .6]])
  };

  const camera = track([640, 330, 1.06], [
    [.2, [560, 310, 1.12], 1.8], [at(1) - .15, [440, 270, 1.45], .9], [at(2) - .15, [850, 260, 1.5], 0], [at(3) - .12, [430, 260, 1.55], 0], [at(3, 4) - .1, [560, 230, 1.62], .7], [at(4) - .12, [850, 260, 1.55], 0], [at(4, 5), [840, 260, 1.7], 1.2], [at(5) - .12, [430, 270, 1.45], 0], [at(5, 11), [470, 260, 1.55], .8],
    [at(6) - .12, [850, 260, 1.5], 0], [at(7) - .12, [420, 230, 1.7], 0], [at(7, 6), [440, 260, 1.5], .9], [at(8) - .12, [850, 260, 1.5], 0], [at(9) - .12, [430, 260, 1.5], 0], [at(9, 8), [520, 290, 1.3], .9], [at(10) - .12, [840, 280, 1.45], 0], [at(10, 5), [740, 310, 1.28], .9], [at(10, 11), [840, 260, 1.55], .7],
    [at(11) - .12, [440, 260, 1.55], 0], [at(11, 6), [560, 280, 1.35], .9], [show, [800, 280, 1.5], .01], [at(12, 5), [780, 300, 1.75], .7], [at(13) - .12, [450, 260, 1.55], 0], [at(13, 7), [470, 250, 1.65], .8], [at(14) - .12, [860, 240, 1.7], 0], [at(14, 5), [850, 270, 1.5], .8], [at(15) - .12, [440, 260, 1.5], 0], [at(15, 11), [640, 310, 1.15], 1.2],
    [serve, [645, 310, 1.4], 0], [serve + .6, [640, 330, 1.07], 3.6]
  ]);

  const minutes = (t) => (t >= serve ? 1226 : 1215 + Math.max(0, t) / 60);
  const pulse = (from, to, over = .3) => track(0, [[from, 1, over], [to, 0, .25]]);
  const message = pulse(at(5, 3) - .1, at(5, 9) + .5), compare = pulse(at(6, 2) - .1, end(6) + .45), cross = track(0, [[at(6, 5), 1, .25]]), right = track(0, [[at(6, 9) - .1, 1, .3]]), tick = track(0, [[at(6, 13), 1, .25]]);
  const hour = pulse(at(8, 2) - .1, end(8) + .5), filled = track(0, [[at(8, 3), .5, at(8, 7) - at(8, 3) + .2]]), half = track(0, [[at(8, 7) - .05, 1, .25]]), whole = track(0, [[at(8, 10), .5, at(8, 13) - at(8, 10) + .2]]);
  const big = pulse(at(12, 5) + .1, at(13, 7) - .05), begins = track(0, [[at(12, 8), 1, .3]]), nine = track(0, [[at(13, 5), 1, .3]]);
  const open = track(0, [[serve, 1, 0]]), cut = track(0, [[serve - .3, 1, .28], [serve + .02, 0, .5]]);
  const labels = [
    { at: at(3, 7) - .1, text: "Viertel nach acht", x: 642, y: 86, up: true, until: 1.5 },
    { at: at(10, 5) - .1, text: "das Popcorn", x: 700, y: 534, up: false, until: 1.5 },
    { at: serve + 1.2, text: "neues Popcorn", x: 640, y: 296, up: true, until: 2.2 }
  ];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 }), poseHer = puppet(svg, { name: "Lena", dir: -1 }), alive = room.alive(n, api.calm);
  const see = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const between = (t, a, b) => t >= a && t < b;
  const appear = (key, v) => { see(key, v > .01); n[key].setAttribute("opacity", f(v)); };
  room.setHands(n, "late", 510); room.setHands(n, "right", 450);

  return function render(t) {
    alive(t, { minutes: minutes(t), open: open(t), pop: t >= at(15, 6) ? 1 : .5 });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people; he comes in with a little bounce */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    if (t < 2.05 && !api.calm) a.y -= Math.abs(Math.sin(t * 7)) * 7 * Math.min(1, (2.05 - t) / .4);
    const held = between(t, show + .15, serve), eats = t >= serve;
    a.gripF = eats ? "hold" : between(t, at(3, 5), end(3)) ? "point" : "open"; a.gripN = between(t, at(5, 11), end(5)) ? "point" : "open";
    b.gripF = held || eats ? "hold" : between(t, at(6), at(6, 9)) || between(t, at(10, 6), end(10)) ? "point" : "open";
    b.gripN = between(t, at(12, 5) + .2, end(12)) ? "point" : "open";
    const ha = poseHim(a), hb = poseHer(b);

    /* the tub is empty until the last cut; the tickets stay in her hand */
    see("empty", !eats); move("tub", 700, 514); see("full", eats); move("full", 640, 518);
    see("tickets", held); move("tickets", hb.F[0] - 30, hb.F[1] - 6, " rotate(" + f(between(t, at(12, 4), at(14, 5)) ? 6 : -4) + ") translate(-62,0)");
    const chew = (key, h, s) => { see(key, eats && h[1] < 365); move(key, h[0] + s * 32, h[1] - 6); };
    chew("bite1", ha.F, 1); chew("bite2", hb.F, -1);

    /* laid over the picture */
    const over = (key, v, px, py, size) => { appear(key, v); move(key, px, py, " scale(" + f(size * (.86 + .14 * v)) + ")"); };
    const m = message(t), c = compare(t), h = hour(t), g = big(t), dark = Math.max(c, h, g * .9);
    see("dim", dark > .01); n.dim.setAttribute("opacity", f(dark * .66));
    over("message", m, 1000, 130, 1.08); over("compare", c, 640, 398, 1.28); over("hour", h, 640, 360, 1.5); over("bigticket", g, 640, 310, 1.4);
    appear("cross", cross(t)); appear("right", right(t)); appear("tick", tick(t)); appear("begins", begins(t)); appear("nine", nine(t));
    const q = Math.min(1, filled(t) + whole(t)); room.setHands(n, "hour", 420 + q * 60);
    const ang = q * 2 * Math.PI, r = 126; n.fill.setAttribute("d", q < .005 ? "M0,0" : q > .995 ? "M-168," + -r + "A" + r + "," + r + " 0 1 1 -168.1," + -r + "Z" : "M-168,0V" + -r + "A" + r + "," + r + " 0 " + (q > .5 ? 1 : 0) + " 1 " + f(-168 + Math.sin(ang) * r) + "," + f(-Math.cos(ang) * r) + "Z");
    const top = 109 - q * 200; n.level.setAttribute("d", q < .02 ? "M0,0" : "M-43," + f(Math.min(top, 96)) + "H43V96Q43,109 30,109H-30Q-43,109 -43,96Z"); appear("halfway", half(t));
    const black = cut(t); appear("cut", black);

    n.label.innerHTML = labels.filter((l) => between(t, l.at, l.at + l.until)).map((l) => api.label(l, t - l.at, z, l.until)).join("");
  };
}
