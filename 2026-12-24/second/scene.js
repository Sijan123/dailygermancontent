/*
 * Größe siebenundvierzig.
 *
 * Two identical parcels, two swapped labels: Lena unwraps the socks meant for
 * Jonas's father, and he is already wearing her hat.
 */

import { figure, puppet } from "../../engine/cast.js";
import { track } from "../../engine/timeline.js";
import * as room from "../../engine/places/livingroom.js";

export const gaps = { 1: 1.3, 2: 1.0, 3: .4, 4: 2.7, 5: .35, 6: .5, 7: .3, 8: .5, 9: .35, 10: .45, 11: 2.2, 12: .5, 13: .5, 14: 1.1, 15: .5 };
export const tail = 3.4;
export const extras = [];
export const words = [
  ["das Geschenk", "present"], ["das Paket", "parcel"], ["die Socke, die Socken", "sock, socks"], ["die Mütze", "woolly hat"],
  ["aufmachen", "to open"], ["verwechseln", "to mix up"], ["behalten", "to keep"], ["frieren", "to be cold"], ["Jetzt bist du dran!", "It's your turn now!"]
];

/* ---- things ---- */

const PAINT =
  '<linearGradient id="gsPaper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d2328"/><stop offset=".6" stop-color="#c8403d"/><stop offset="1" stop-color="#a52f31"/></linearGradient>' +
  '<linearGradient id="gsWool" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b727b"/><stop offset=".55" stop-color="#a5acb4"/><stop offset="1" stop-color="#7f868f"/></linearGradient>' +
  '<linearGradient id="gsPink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c65f86"/><stop offset=".6" stop-color="#f5a3bf"/><stop offset="1" stop-color="#dc7c9f"/></linearGradient>' +
  '<radialGradient id="gsBobble" cx=".6" cy=".35" r=".7"><stop offset="0" stop-color="#ffe3ec"/><stop offset=".6" stop-color="#f0a0bb"/><stop offset="1" stop-color="#c0668a"/></radialGradient>';

const BOW = '<path d="M0,-44C-20,-78 -52,-74 -48,-56C-46,-44 -18,-42 0,-44C18,-42 46,-44 48,-56C52,-74 20,-78 0,-44Z" fill="#dcab4c" stroke="#8d6420" stroke-width="2" stroke-linejoin="round"/><path d="M-6,-46C-22,-60 -36,-62 -40,-56M6,-46C22,-60 36,-62 40,-56" fill="none" stroke="#fbe5a6" stroke-width="3" stroke-linecap="round"/><path d="M-3,-44L-20,-20L-10,-22L-4,-12L2,-42L14,-14L18,-24L28,-22Z" fill="#c8943a"/><circle cy="-45" r="7" fill="#efc870"/>';
const PARCEL = '<path d="M-68,-40Q0,-50 68,-40Q74,0 68,40Q0,48 -68,40Q-74,0 -68,-40Z" fill="url(#gsPaper)"/><path d="M-66,-38Q0,-48 66,-38" fill="none" stroke="#ef8a7c" stroke-width="2.5" opacity=".7"/>' +
  [[-48, -20], [-30, 14], [-52, 24], [32, -20], [50, 8], [30, 26]].map(([x, y]) => '<path d="M' + x + "," + (y - 7) + "V" + (y + 7) + "M" + (x - 6) + "," + (y - 3.5) + "L" + (x + 6) + "," + (y + 3.5) + "M" + (x + 6) + "," + (y - 3.5) + "L" + (x - 6) + "," + (y + 3.5) + '" stroke="#f6d9b0" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>').join("") +
  '<path d="M-7,-45H7V44H-7Z" fill="#dcab4c"/><path d="M-70,-6H70V7H-70Z" fill="#dcab4c"/><path d="M-5,-44V43M-69,-5H69" stroke="#fbe5a6" stroke-width="1.6" opacity=".8"/>';

/** Unwrapped, with the wool showing. */
const OPENED = '<path d="M-86,-14L-58,-46L-20,-34L14,-50L52,-38L84,-20L66,30Q0,48 -68,34Z" fill="#7c1f25"/><path d="M-46,-10C-40,-38 40,-40 48,-10L40,20H-42Z" fill="url(#gsWool)"/><path d="M-30,-24V10M-16,-29V10M-2,-31V10M12,-31V10M26,-27V10" stroke="#5c636c" stroke-width="2" opacity=".6"/><path d="M-92,-6L-50,4L-10,-4L30,6L88,-10L68,40Q0,50 -68,40Z" fill="url(#gsPaper)"/><path d="M-92,-6L-50,4L-10,-4L30,6L88,-10" fill="none" stroke="#f3cfc2" stroke-width="3" stroke-linejoin="round"/><path d="M-40,12L-52,38M22,14L36,40" stroke="#7c1f25" stroke-width="2" opacity=".6"/>';
const PAPER = '<ellipse cx="0" cy="4" rx="62" ry="8" fill="url(#lrShadow)"/><path d="M-54,2L-44,-16L-22,-10L-6,-26L14,-12L36,-20L54,2Q0,10 -54,2Z" fill="url(#gsPaper)"/><path d="M-44,-16L-22,-10L-14,3M-6,-26L4,-6L14,-12M36,-20L24,0" fill="none" stroke="#f0a698" stroke-width="2" opacity=".7"/><path d="M-30,0C-46,-14 -20,-22 -8,-8C4,-24 30,-18 14,-2" fill="none" stroke="#dcab4c" stroke-width="6" stroke-linecap="round"/>';

/* Hangs from the cuff at 0,0, the toe to the left. */
const SOCK = '<path d="M-26,-6H26V74C26,108 14,120 -4,130L-58,158C-94,172 -120,146 -106,122C-96,104 -58,104 -42,86C-28,72 -26,54 -26,32Z" fill="url(#gsWool)" stroke="#565d66" stroke-width="2"/>' +
  '<path d="M26,74C26,108 14,120 -4,130C-14,112 -2,84 26,74ZM-70,163C-100,168 -118,144 -106,122C-100,112 -88,108 -76,105C-88,124 -86,148 -70,163Z" fill="#5b6470"/><path d="M-28,-8H28V20H-28Z" fill="#8b929b" stroke="#565d66" stroke-width="2"/><path d="M-20,-6V18M-12,-6V18M-4,-6V18M4,-6V18M12,-6V18M20,-6V18" stroke="#5e666f" stroke-width="2"/>' +
  '<path d="M-20,34l5,6l5,-6l5,6l5,-6l5,6l5,-6l5,6l5,-6M-20,50l5,6l5,-6l5,6l5,-6l5,6l5,-6l5,6l5,-6" fill="none" stroke="#dfe3e6" stroke-width="2.4" stroke-linejoin="round" opacity=".8"/>';
const SIZE = '<g transform="translate(6,96) rotate(-6)" font-family="IBM Plex Sans,sans-serif"><path d="M0,-34V-20" stroke="#8a6b3b" stroke-width="2"/><rect x="-27" y="-20" width="54" height="40" rx="6" fill="#fffaf0" stroke="#b9a988" stroke-width="2"/><text y="10" font-size="28" font-weight="700" text-anchor="middle" fill="#1f2a3c">47</text></g>';
/* The pair, folded on the table. */
const FOLDED = '<ellipse cx="0" cy="5" rx="60" ry="8" fill="url(#lrShadow)"/><path d="M-60,2C-66,-14 -48,-22 -30,-20L48,-22Q56,-12 50,2Q0,8 -60,2Z" fill="url(#gsWool)" stroke="#565d66" stroke-width="1.6"/><path d="M-54,-10C-60,-24 -44,-32 -26,-30L46,-33Q54,-24 48,-14Q0,-8 -54,-10Z" fill="url(#gsWool)" stroke="#565d66" stroke-width="1.6"/><path d="M-54,-10C-60,-24 -46,-31 -34,-30Q-30,-20 -36,-10ZM-60,2C-64,-8 -58,-14 -50,-10L-38,-8L-40,4Z" fill="#5b6470"/><path d="M30,-31V-13M37,-31V-13M44,-31V-14M32,-13V3M39,-14V3" stroke="#5e666f" stroke-width="2"/>';
/* Worn as a mitten: x runs along the forearm, the empty toe flops over. */
const MITTEN = '<path d="M-52,-25C-20,-30 14,-32 34,-26C62,-18 84,4 88,32C90,56 66,64 54,46C46,32 34,28 12,28L-52,26Z" fill="url(#gsWool)" stroke="#565d66" stroke-width="2"/><path d="M60,-8C78,4 88,20 88,34C89,56 66,64 54,46C52,24 54,8 60,-8Z" fill="#5b6470"/><path d="M-56,-28H-32V29H-56Z" fill="#8b929b" stroke="#565d66" stroke-width="2"/><path d="M-54,-18H-34M-54,-8H-34M-54,2H-34M-54,12H-34M-54,21H-34" stroke="#5e666f" stroke-width="2"/><path d="M-18,-20l6,5l-6,5l6,5l-6,5l6,5l-6,5l6,5l-6,5M-2,-21l6,5l-6,5l6,5l-6,5l6,5l-6,5l6,5l-6,5" fill="none" stroke="#dfe3e6" stroke-width="2.4" stroke-linejoin="round" opacity=".8"/>';

/* Brim at 0,0. */
const HAT = '<path d="M-58,-8C-62,-66 -34,-100 0,-100C34,-100 62,-66 58,-8Z" fill="url(#gsPink)"/><path d="M-36,-14C-40,-54 -24,-86 -8,-98M-14,-12C-16,-50 -10,-80 -3,-98M10,-12C12,-50 8,-80 3,-98M34,-14C38,-54 24,-86 8,-98" fill="none" stroke="#b9577c" stroke-width="2.4" opacity=".6"/><rect x="-66" y="-24" width="132" height="32" rx="15" fill="#f8b6cc" stroke="#c0668a" stroke-width="2"/><path d="M-50,-20V4M-36,-21V5M-22,-22V6M-8,-22V6M6,-22V6M20,-22V6M34,-21V5M48,-20V4" stroke="#cf7396" stroke-width="2.4" opacity=".7"/>' +
  '<g transform="translate(0,-116)">' + Array.from({ length: 14 }, (_, i) => '<circle cx="' + (Math.cos(i * .449) * 23).toFixed(1) + '" cy="' + (Math.sin(i * .449) * 23).toFixed(1) + '" r="8" fill="' + (i > 1 && i < 8 ? "#cc7093" : "#f3aac3") + '"/>').join("") + '<circle r="26" fill="url(#gsBobble)"/></g>';

const PHONE = '<g data-s="phone"><g data-s="phoneLit"><circle r="64" fill="url(#lrWarm)"/></g><rect x="-24" y="-43" width="50" height="88" rx="9" fill="#6a7178"/><rect x="-25" y="-44" width="50" height="88" rx="9" fill="#14181b"/><path d="M-19,-44H19" stroke="#59616a" stroke-width="2"/><circle cx="-12" cy="-31" r="5.5" fill="#2d353c" stroke="#59616a" stroke-width="1.5"/></g>';
const PHONEFLAT = '<g data-s="phoneFlat"><ellipse cy="4" rx="48" ry="7" fill="url(#lrShadow)"/><path d="M-32,-7H40L32,6H-42Z" fill="#14181b"/><path data-s="screen" d="M-29,-5H35L29,4H-37Z" fill="#cfe3f5"/><path d="M-42,6H32V9H-42Z" fill="#59616a"/></g>';

/* ---- laid over the picture ---- */

const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="600"';
const tag = (key, name, tone) => '<g data-s="' + key + '"><path d="M-78,-26H64L82,0L64,26H-78Q-84,26 -84,20V-20Q-84,-26 -78,-26Z" fill="' + tone + '"/><circle cx="64" r="5" fill="#fffdf8"/><text x="-6" y="11" font-size="32" text-anchor="middle" fill="#fff">' + name + '</text></g>';
const half = (x, what) => '<g transform="translate(' + x + ',0)"><rect x="-165" y="-190" width="330" height="380" rx="22" fill="#fffdf8"/>' + what + '<path d="M0,-28V2M-11,-9L0,3L11,-9" fill="none" stroke="#8a90a2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(0,66) scale(.92)">' + PARCEL + BOW.replace("M-3,-44", "M-3,-43") + '</g></g>';
/* What is in each parcel stays put; the labels change places. */
const SWAP = '<g data-s="swap" ' + FONT + '>' +
  half(-185, '<g transform="translate(0,-54) scale(.82)">' + HAT + '</g>') +
  half(185, '<g transform="translate(-6,-158) scale(.64)">' + '<g transform="translate(16,0)">' + SOCK + '</g><g transform="translate(78,0)">' + SOCK + '</g></g>') +
  '<g data-s="same"><circle r="37" fill="#1f2a3c"/><path d="M-16,-8H16M-16,8H16" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>' +
  tag("tagPapa", "Papa", "#2f5d8a") + tag("tagLena", "Lena", "#a8455f") + '</g>';

const BUBBLE = '<g data-s="bubble"><g fill="#fffdf8"><circle cx="-126" cy="96" r="9"/><circle cx="-102" cy="76" r="15"/><path d="M-70,58C-112,46 -108,-6 -74,-12C-84,-62 -34,-92 0,-74C30,-100 88,-74 78,-26C116,-14 112,44 70,50C46,78 -40,82 -70,58Z"/></g><g transform="translate(2,46) scale(.74)">' + HAT + '</g></g>';

const PAPA = '<g transform="translate(0,-28)"><clipPath id="gsPhoto"><rect x="-120" y="-120" width="240" height="222" rx="10"/></clipPath><g clip-path="url(#gsPhoto)">' +
  '<rect x="-120" y="-120" width="240" height="222" fill="#a9bcc0"/><path d="M-120,20H120V102H-120Z" fill="#8ba1a6"/><rect x="-108" y="-104" width="58" height="70" fill="#f1ebde"/><rect x="-102" y="-98" width="46" height="58" fill="#6d87a8"/><path d="M-79,-98V-40M-102,-69H-56" stroke="#f1ebde" stroke-width="4"/>' +
  '<path d="M92,-70L62,-10H74L52,36H132L110,-10H122Z" fill="#2f5638"/><g fill="#ffd66e"><circle cx="90" cy="-28" r="4"/><circle cx="76" cy="14" r="4"/><circle cx="104" cy="6" r="4"/><circle cx="92" cy="-72" r="6"/></g>' +
  '<path d="M-92,112C-90,64 -52,52 -24,46H24C54,52 90,64 92,112Z" fill="#4f6b4a"/><path d="M-26,44Q0,66 26,44L30,54Q0,80 -30,54Z" fill="#3a5237"/>' +
  // his head is broader than Jonas's, with the same colouring
  '<path d="M-20,20H20V52Q0,64 -20,52Z" fill="#8d5a3e"/><path d="M-50,-34C-52,-4 -50,20 -36,36C-22,52 22,52 36,36C50,20 52,-4 50,-34C50,-66 -50,-66 -50,-34Z" fill="#cf9a72"/><ellipse cx="-53" cy="-4" rx="8" ry="13" fill="#c08a64"/><ellipse cx="53" cy="-4" rx="8" ry="13" fill="#c08a64"/>' +
  '<path d="M-51,-10C-46,4 -40,8 -30,8C-14,0 14,0 30,8C40,8 46,4 51,-10C56,30 36,64 0,66C-36,64 -56,30 -51,-10Z" fill="#ebe7df"/><path d="M-36,26C-32,44 -20,54 -12,58M36,26C32,44 20,54 12,58M0,40V62" stroke="#c3bdb1" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  '<path d="M-20,20Q0,44 20,20Q0,26 -20,20Z" fill="#5a1f1f"/><path d="M-17,21.5Q0,28 17,21.5Q0,33 -17,21.5Z" fill="#fff"/><path d="M0,9C-10,4 -28,10 -32,20C-20,22 -8,20 0,15C8,20 20,22 32,20C28,10 10,4 0,9Z" fill="#f7f4ee"/>' +
  '<path d="M0,-18C-3,-6 -9,2 -7,6C-3,11 3,11 7,6C9,2 3,-6 0,-18Z" fill="#b87b56"/><ellipse cx="-30" cy="2" rx="10" ry="7" fill="#d9775c" opacity=".45"/><ellipse cx="30" cy="2" rx="10" ry="7" fill="#d9775c" opacity=".45"/>' +
  '<path d="M-30,-12Q-21,-23 -12,-12M12,-12Q21,-23 30,-12" fill="none" stroke="#2b1a14" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke="#39424c" stroke-width="3"><circle cx="-21" cy="-14" r="15"/><circle cx="21" cy="-14" r="15"/><path d="M-6,-15Q0,-19 6,-15M-36,-15L-50,-19M36,-15L50,-19"/></g>' +
  '<g transform="translate(0,-32) scale(.98,.52) rotate(-3)">' + HAT.replace(/<g transform="translate\(0,-116\)">.*$/, "") + '</g><g transform="translate(-3,-94) scale(.72)">' + HAT.slice(HAT.indexOf('<g transform="translate(0,-116)">')).replace("translate(0,-116)", "translate(0,0)") + '</g>' +
  '</g></g>';
const PHOTO = '<g data-s="photo" ' + FONT + '><rect x="-146" y="-216" width="292" height="440" rx="30" fill="#14181b"/><rect x="-134" y="-204" width="268" height="416" rx="20" fill="#e9eef0"/><path d="M-134,-160V-184Q-134,-204 -114,-204H114Q134,-204 134,-184V-160Z" fill="#2f5d8a"/><text y="-173" font-size="25" text-anchor="middle" fill="#fff">Papa</text>' + PAPA +
  '<g font-size="21" fill="#1f2a3c"><g data-s="note1"><rect x="-122" y="86" width="210" height="42" rx="14" fill="#fff"/><text x="-106" y="114">Danke, mein Junge!</text></g><g data-s="note2"><rect x="-122" y="133" width="236" height="74" rx="14" fill="#fff"/><g font-size="19"><text x="-108" y="155">Ich bin so froh, dass</text><text x="-108" y="176">es diesmal keine</text><text x="-108" y="197">Socken sind!</text></g></g></g></g>';

/* ---- the scene ---- */

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' + room.PAINT + PAINT + '</defs><g data-s="world">' + room.VIEW + room.ROOM + room.chair(262, 1) + room.chair(1018, -1) +
      him.back + her.back + room.chairFront(262, 1) + room.chairFront(1018, -1) + room.TABLE + PHONEFLAT +
      '<g data-s="paper">' + PAPER + '</g><g data-s="folded">' + FOLDED + '</g>' + him.armF + her.armF +
      '<g data-s="parcel">' + PARCEL + '<g data-s="bow">' + BOW + '</g><g data-s="nametag"><path d="M-6,-42L-30,-28" stroke="#8a6b3b" stroke-width="2"/><rect x="-68" y="-34" width="58" height="28" rx="4" fill="#fffaf0" stroke="#b9a988" stroke-width="1.5"/><text x="-39" y="-13" font-size="19" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>Lena</text></g></g><g data-s="opened">' + OPENED + '</g>' +
      '<g data-s="sockF">' + SOCK + '</g><g data-s="sockN">' + SOCK + SIZE + '</g>' + PHONE + her.armN + him.armN +
      '<g data-s="mittenF">' + MITTEN + '</g><g data-s="mittenN">' + MITTEN + '</g>' + BUBBLE + room.GLOW + '<g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + SWAP + PHOTO;
}

/** Everything cued. `T` is the timeline; the result draws the scene at time t. */
export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [66, 226], RESTF = [140, 200];
  const got = at(1, 7) + .15;                       // she has hold of the parcel
  const untie = end(3) + .35, unwrap = untie + .75, lift = unwrap + .75;
  const down = at(6, 3), buzz = end(10) + .35;      // socks put down; the phone hums
  const take = at(14, 10) - .1, wear = at(14, 15) - .12;

  const him = {
    x: track(520, [[at(1) - .5, 500, .5], [end(1) + .15, 380, .95]]),
    y: track(215, [[end(1) + .45, 345, .8]]),
    sit: track(0, [[end(1) + .45, 1, .8]]),
    lean: track(0, [[at(1, 4), 7, .5], [end(1) + .15, 3, .5], [end(1) + 1.2, 0, .5], [at(3, 5), 5, .4], [untie, 3, .5], [at(4), 1, .4], [at(5), 8, .2], [at(5, 3), 4, .5], [at(6), 0, .5], [at(7), -3, .3], [at(7, 6), 2, .5], [at(9), 0, .4], [at(9, 5), 3, .5], [at(10, 1), 6, .3], [buzz, 2, .4], [at(11, 2), 0, .4], [at(12), 8, .5], [at(13), 1, .5], [at(13, 12), -4, .3], [end(13), 2, .5], [at(15), 4, .4], [at(15, 11), 1, .4]]),
    tilt: track(2, [[at(1), -3, .4], [at(1, 4), 5, .4], [at(2), 0, .5], [at(3), -6, .3], [at(3, 5), 5, .3], [at(4), 0, .4], [at(5), -5, .18], [at(5, 2), 4, .3], [at(6), 6, .4], [at(7), -7, .25], [at(7, 5), 7, .4], [at(8), 3, .4], [at(9, 5), -3, .4], [at(10), 0, .3], [buzz + .1, 7, .3], [at(11), 9, .3], [at(11, 2), 3, .4], [at(12), 0, .4], [at(13), 8, .4], [at(13, 12), -5, .3], [at(14), 0, .5], [at(14, 15), 5, .4], [at(15), -3, .3], [at(15, 3), 2, .4], [at(15, 11), 6, .3]]),
    turn: track(.7, [[at(1), .85, .4], [at(7), .4, .3], [at(7, 4), .75, .4], [at(9), .5, .4], [at(9, 5), .8, .4], [buzz + .1, .55, .3], [at(11, 2), .8, .4], [at(13), .55, .4], [at(13, 12), .85, .3]]),
    lookX: track(.7, [[at(1), .8, .2], [at(7), .1, .2], [at(7, 4), .7, .2], [at(9), .2, .3], [at(9, 5), .8, .2], [buzz + .1, .6, .2], [at(11, 2), .8, .2], [at(13), .6, .2], [at(13, 12), .8, .2]]),
    lookY: track(.7, [[at(1), .3, .2], [at(1, 5), .9, .2], [at(1, 8), .4, .3], [end(1) + 1.2, .1, .4], [untie, .7, .3], [at(4), .3, .3], [at(4, 7), .1, .3], [at(5, 2), .4, .2], [at(5, 7), 0, .2], [at(7), -.4, .2], [at(7, 4), 0, .2], [at(9), .5, .3], [at(9, 5), -.2, .3], [at(10, 1), .1, .2], [buzz + .1, 1, .2], [at(11, 2), 0, .3], [at(11, 5), .9, .3], [at(12), 0, .2], [at(13), .9, .3], [at(13, 12), 0, .2], [take, .6, .3], [wear + .2, 0, .3]]),
    brow: track(.4, [[at(1), .7, .3], [at(2), .4, .5], [at(3), .9, .2], [untie, .8, .4], [at(4), .5, .3], [at(4, 3), 1, .3], [at(5), 1.5, .13], [at(5, 2), .7, .4], [at(7), .3, .2], [at(7, 4), 1, .3], [at(9), .5, .4], [at(9, 10), .9, .3], [buzz + .1, .9, .2], [at(11), .7, .3], [at(12), .6, .3], [at(13), .5, .3], [at(13, 12), 1.4, .2], [at(14), .7, .5], [wear + .2, 1.1, .3], [at(15), .5, .4], [at(15, 11), 1, .3]]),
    frown: track(0, [[at(4, 3), .4, .3], [at(5), -.5, .15], [at(5, 2), .2, .3], [at(7), .3, .2], [at(7, 3), -.9, .3], [at(9), -.6, .4], [at(9, 9), -.2, .3], [at(11), -.8, .3], [at(13), 0, .4]]),
    smile: track(.6, [[at(2), .7, .4], [at(3), .9, .3], [at(4), .5, .3], [at(4, 3), -.1, .3], [at(5), -.4, .13], [at(6, 6), .4, .4], [at(7), .5, .2], [at(7, 3), -.3, .3], [at(9), -.1, .4], [at(9, 10), .4, .4], [buzz + .1, 0, .3], [at(11, 2), -.1, .3], [at(12, 6), .4, .4], [at(13, 2), .6, .3], [at(13, 12), .9, .3], [at(14), .7, .5], [wear + .2, 1.1, .3], [at(15, 11), 1.1, .3]]),
    eyes: track(.9, [[at(5), 1.35, .13], [at(5, 3), 1, .4], [at(6, 6), .85, .4], [at(11), 1, .3], [at(13, 12), 1.25, .2], [at(14), .9, .5], [wear + .3, .75, .3], [at(15), .9, .3], [end(15) + .3, .7, .4]]),
    handN: track([82, 190], [[at(1, 4), [150, 208], .5], [got + .1, [120, 190], .4], [end(1) + .5, REST, .8], [at(3), [70, 90], .3], [at(3, 5), [165, 130], .3], [untie, REST, .5], [at(5), [52, 112], .2], [at(5, 3), [176, 126], .3], [at(5, 7), [30, 128], .3], [at(6), REST, .5], [at(7), [56, 104], .2], [at(7, 2), [40, 128], .3], [at(7, 6), REST, .4], [at(9, 10), [46, 104], .4], [at(9, 12), [54, 82], .3], [at(10), REST, .5], [buzz + .4, [156, 226], .4], [buzz + .85, [118, 142], .45], [at(12, 0), [216, 96], .5], [at(13) - .1, [118, 142], .5], [at(14), [88, 228], .6], [at(14, 3), REST, .5], [at(15), [150, 120], .4], [at(15, 2), REST, .5], [at(15, 11), [34, 124], .3], [end(15) + .7, REST, .7]]),
    handF: track([186, 176], [[at(1, 4), [240, 186], .5], [got + .1, [180, 180], .4], [end(1) + .5, RESTF, .8], [at(5), [208, 92], .2], [at(5, 3), RESTF, .5], [at(7), [212, 84], .2], [at(7, 2), RESTF, .4], [at(9, 10), [204, 84], .4], [at(9, 12), [208, 60], .3], [at(10), RESTF, .5], [at(13, 12), [190, 110], .3], [at(14), RESTF, .5], [at(15, 4), [200, 130], .4], [at(15, 10), RESTF, .5]])
  };

  const her = {
    x: track(900, []), y: track(345, []), sit: track(1, []),
    lean: track(0, [[at(1, 4), 9, .5], [got + .1, 1, .6], [at(2, 8), 4, .4], [at(3), 0, .4], [untie, 5, .4], [lift, -2, .4], [at(5), -3, .25], [at(6), 0, .5], [at(6, 5), 4, .4], [at(7), 0, .4], [at(8), 4, .4], [at(9), 1, .4], [at(10), 5, .2], [at(10, 5), 2, .5], [buzz, 5, .4], [at(12), 11, .4], [at(12, 6), 5, .4], [at(13), 6, .3], [at(13, 12), -5, .3], [at(14), 0, .5], [take, 6, .3], [take + .5, 0, .4], [at(15), 2, .5]]),
    tilt: track(-2, [[at(1), 3, .4], [got, 7, .4], [at(2, 8), -5, .3], [at(3), 3, .3], [untie, 9, .3], [lift + .2, 2, .3], [at(4), 7, .3], [at(4, 5), -4, .4], [at(5), -6, .2], [at(6), -4, .3], [at(6, 4), 5, .3], [at(6, 10), 8, .3], [at(7, 5), -4, .4], [at(8), 6, .4], [at(9, 5), 0, .4], [at(9, 10), -6, .3], [at(10), 2, .2], [buzz + .2, -3, .4], [at(12), 6, .3], [at(12, 2), -6, .2], [at(12, 6), 3, .3], [at(12, 11), -4, .4], [at(13, 12), -9, .3], [at(14), 3, .4], [take, 7, .3], [wear, -5, .2], [at(14, 17), 6, .4], [at(15), -3, .4], [end(15) + .3, 6, .4]]),
    turn: track(.75, [[got, .6, .4], [at(2, 8), .85, .3], [untie, .5, .3], [at(4), .5, .3], [at(4, 5), .85, .4], [at(8), .85, .3], [take, .6, .3], [wear, .7, .1]]),
    lookX: track(.7, [[got, .4, .3], [at(2, 8), .8, .2], [untie, .3, .3], [at(4, 5), .8, .3], [take, .4, .2], [wear, .8, .1]]),
    lookY: track(-.6, [[at(1, 4), .5, .3], [got, 1, .2], [at(2, 8), 0, .2], [end(3) + .1, 1, .2], [lift, .5, .3], [at(4, 5), 0, .2], [at(4, 7), .7, .2], [at(5), 0, .2], [at(5, 3), .7, .3], [at(6), 0, .2], [at(8), 0, .2], [at(10, 1), .7, .2], [at(10, 5), 0, .2], [buzz, .9, .2], [at(11), .3, .3], [at(12), .4, .2], [at(12, 11), 0, .3], [at(13), .1, .3], [take - .1, .9, .2], [take + .5, .3, .2], [wear, 0, .1], [at(14, 17), -.1, .2]]),
    brow: track(.4, [[at(1, 4), .9, .3], [at(2), 1, .2], [at(2, 8), .8, .3], [at(3), .6, .3], [untie, .7, .3], [lift + .2, .2, .3], [at(4, 3), 1.1, .2], [at(4, 7), .5, .4], [at(5), 1.3, .15], [at(6), .9, .3], [at(6, 6), .5, .4], [at(8), .9, .3], [at(9, 10), 1, .3], [at(10), 1.4, .15], [at(10, 5), .7, .4], [buzz, .9, .2], [at(12, 2), 1.5, .15], [at(12, 11), .8, .4], [at(13, 12), 1.2, .2], [at(14), .6, .4], [wear, 1.1, .2], [at(15), .7, .5]]),
    frown: track(0, [[lift + .2, .5, .3], [at(4, 3), -.2, .3], [at(4, 7), .4, .3], [at(5), -.3, .2], [at(8), -.4, .3], [at(10), 0, .2], [at(10, 5), -.5, .3], [at(12), 0, .3]]),
    smile: track(.6, [[at(1, 4), .9, .4], [at(2, 8), .7, .3], [at(3), .9, .3], [lift + .2, .1, .3], [at(4), -.1, .3], [at(5), 0, .2], [at(6), .6, .3], [at(6, 6), .9, .4], [at(7, 4), .4, .4], [at(8), .1, .3], [at(9, 10), .8, .4], [at(10), .1, .2], [at(11), -.1, .4], [at(12, 2), .5, .3], [at(12, 6), .9, .3], [at(13, 12), 1.2, .3], [at(14), .8, .5], [wear, 1.1, .2]]),
    eyes: track(.9, [[at(2), 1.05, .2], [untie, .85, .3], [at(4, 3), 1.15, .2], [at(4, 8), .9, .3], [at(5), 1.2, .15], [at(6, 6), .8, .4], [at(8), .95, .3], [at(10), 1.3, .15], [at(10, 5), .95, .4], [at(12, 2), 1.35, .15], [at(12, 7), 1, .4], [at(13, 12), .6, .3], [at(14), .9, .4], [at(14, 17), .65, .3], [at(15), .85, .3], [end(15) + .4, .7, .4]]),
    handN: track(REST, [[at(1, 5), [178, 104], .5], [got + .1, [70, 176], .6], [at(2), [82, 168], .3], [at(2, 4), [70, 180], .3], [untie, [110, 130], .3], [untie + .3, [60, 104], .3], [unwrap, [120, 160], .25], [unwrap + .25, [40, 176], .4], [lift, [100, 150], .3], [lift + .35, [66, 78], .5], [at(5), [66, 92], .4], [down, [160, 180], .5], [down + .5, [150, 60], .4], [at(6, 10), [84, 142], .4], [at(7), REST, .5], [at(8), [130, 120], .4], [end(8), REST, .5], [at(10), [150, 110], .2], [at(10, 1), [180, 130], .3], [at(10, 5), REST, .5], [at(12), [104, 150], .4], [at(12, 2), [130, 60], .3], [at(12, 7), REST, .5], [at(13, 12), [20, 90], .35], [at(14), REST, .5], [take - .3, [170, 214], .4], [take + .15, [66, 78], .5], [wear, [70, 60], .01], [at(14, 16), [60, 46], .3], [at(14, 18), [74, 62], .3], [end(14) + .2, [70, 100], .5], [at(15, 11), [72, 34], .4]]),
    handF: track(RESTF, [[at(1, 4), [230, 106], .5], [got + .1, [168, 172], .6], [at(2), [172, 164], .3], [at(2, 4), [166, 176], .3], [untie, [150, 128], .3], [untie + .3, [205, 108], .3], [unwrap, [150, 160], .25], [unwrap + .25, [200, 172], .4], [lift, [160, 150], .3], [lift + .35, [212, 52], .5], [at(5), [210, 66], .4], [down, [200, 178], .5], [down + .5, RESTF, .5], [at(12), [220, 110], .4], [at(12, 2), RESTF, .5], [take - .3, [200, 206], .4], [take + .15, [212, 52], .5], [wear, [212, 34], .01], [at(14, 16), [204, 20], .3], [at(14, 18), [214, 38], .3], [end(14) + .2, [206, 96], .5]])
  };

  const camera = track([640, 350, 1.04], [
    [0, [640, 350, 1.04], 0], [at(1) - .3, [690, 320, 1.24], 1.6], [at(2) - .35, [860, 330, 1.45], 0], [at(3) - .12, [400, 300, 1.5], 0],
    [end(3) + .25, [840, 390, 1.55], 0], [lift, [820, 380, 1.45], .7], [at(4, 5), [820, 385, 1.62], 1.2], [at(5) - .1, [400, 300, 1.6], 0], [at(5, 3), [410, 300, 1.72], 1.4],
    [at(6) - .12, [830, 345, 1.4], 0], [at(7) - .12, [410, 300, 1.45], 0], [at(8) - .15, [850, 310, 1.5], 0], [at(9) - .12, [420, 290, 1.42], 0], [at(9, 5), [470, 270, 1.34], .9],
    [at(10) - .12, [850, 300, 1.55], 0], [buzz - .25, [500, 440, 1.7], 0], [buzz + .5, [420, 340, 1.5], .7], [at(12) - .12, [660, 340, 1.2], 0], [at(12, 2) - .1, [890, 300, 1.45], .5],
    [at(13) - .15, [400, 300, 1.52], 0], [at(14) - .75, [640, 350, 1.1], 0], [at(14) - .1, [830, 340, 1.4], .5], [wear, [830, 290, 1.62], 0], [at(15) - .12, [410, 300, 1.42], 0], [at(15, 10), [640, 350, 1.1], 1.2], [end(15) + .6, [640, 360, 1.02], 2.6]
  ]);

  const give = track(0, [[got - .1, 1, .45]]);
  const paper = track([820, 500], [[lift + .15, [772, 590], .5]]);
  const swap = track(0, [[at(7, 1), 1, .4], [end(7) + .1, 0, .3]]);
  const cross = track(0, [[at(7, 5), 1, .75]]), same = track(0, [[at(7, 8), 1, .3]]);
  const bubble = track(0, [[at(9, 9), 1, .35], [end(9) + .1, 0, .25]]);
  const photo = track(0, [[at(12, 2) - .1, 1, .4], [end(13) + .25, 0, .3]]);
  const note1 = track(0, [[at(13, 2), 1, .25]]), note2 = track(0, [[at(13, 5), 1, .25]]);
  const labels = [
    { at: at(2, 1), text: "das Geschenk", x: 765, y: 428, up: true },
    { at: at(4, 4), text: "die Socken", x: 700, y: 520, up: false },
    { at: at(9, 10), text: "die Mütze", x: 640, y: 262, up: false },
    { at: at(11, 2), text: "das Handy", x: 520, y: 424, up: true }
  ];

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 });
  const poseHer = puppet(svg, { name: "Lena", dir: -1 });
  const alive = room.alive(n, api.calm);
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  // from the fingertips, not from the wrist
  const hang = (key, [hx, hy, deg]) => move(key, hx - Math.cos(deg * Math.PI / 180) * 30, hy + Math.sin(deg * Math.PI / 180) * 30 + 10);
  const between = (t, a, b) => t >= a && t < b;

  return function render(t) {
    alive(t);
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t);
    // never show past the edge of the picture
    const hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* people */
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    const sockHeld = between(t, lift, down + .45) || between(t, take + .1, wear), worn = t >= wear;
    if (!api.calm && t > at(15, 11)) b.handN[1] += Math.sin((t - at(15, 11)) * 9) * 9 * Math.max(0, 1 - (t - at(15, 11)) / 3);
    const phoneHeld = between(t, buzz + .8, at(14) + .5);
    a.gripN = t < got + .4 || phoneHeld ? "hold" : between(t, at(3, 5), untie) || between(t, at(5, 3), at(5, 7)) ? "point" : "open";
    a.gripF = t < got + .15 ? "hold" : "open";
    b.gripN = worn ? "none" : between(t, got, untie + .5) || sockHeld ? "hold" : between(t, at(10), at(10, 5)) ? "point" : "open";
    b.gripF = worn ? "none" : between(t, got, untie + .5) || sockHeld ? "hold" : "open";
    const ha = poseHim(a), hb = poseHer(b);
    const mid = (h) => [(h.N[0] + h.F[0]) / 2, (h.N[1] + h.F[1]) / 2];

    /* things */
    const [mx, my] = mid(ha), [lx, ly] = mid(hb), g = give(t);
    show("parcel", t < unwrap); show("bow", t < untie + .3); show("nametag", t < untie + .3);
    // it stays on her lap while she unties it
    const px = t < untie ? mx + (lx - mx) * g : 782, py = t < untie ? my + (ly - my) * g : 518;
    move("parcel", px, py - 14);
    show("opened", between(t, unwrap, lift + .15)); move("opened", 782, 510);
    const [qx, qy] = paper(t); show("paper", t >= lift + .15); move("paper", qx, qy);
    show("sockN", sockHeld); hang("sockN", hb.N);
    show("sockF", sockHeld); hang("sockF", hb.F);
    show("folded", between(t, down + .45, take + .1)); move("folded", 716, 588);
    [["mittenN", hb.N], ["mittenF", hb.F]].forEach(([key, h]) => { show(key, worn); move(key, h[0], h[1], " scale(-1,1) rotate(" + f(h[2]) + ")"); });
    const hum = between(t, buzz, buzz + .9) ? Math.sin(t * 70) * 2 : 0;
    show("phoneFlat", !phoneHeld); move("phoneFlat", 528 + hum, 584);
    n.screen.setAttribute("fill", t >= buzz && t < at(14) ? "#cfe3f5" : "#2a3239");
    show("phone", phoneHeld); show("phoneLit", t < at(12)); move("phone", ha.N[0] + 14, ha.N[1] - 16, " rotate(8)");
    const c = bubble(t); show("bubble", c > .01); n.bubble.setAttribute("opacity", f(c)); move("bubble", 640, 190, " scale(" + f(.8 + .2 * c) + ")");

    /* overlays */
    const k = swap(t), m = cross(t), p = photo(t);
    show("dim", k > .01); n.dim.setAttribute("opacity", f(k * .55));
    show("swap", k > .01); n.swap.setAttribute("opacity", f(k)); move("swap", 640, 360 + (1 - k) * 40, " scale(1.3)");
    move("tagLena", -185 + 370 * m, 152 - Math.sin(m * Math.PI) * 60); move("tagPapa", 185 - 370 * m, 152 + Math.sin(m * Math.PI) * 24);
    const e = same(t); n.same.setAttribute("opacity", f(e)); move("same", 0, 66, " scale(" + f(.6 + .4 * e) + ")");
    show("photo", p > .01); n.photo.setAttribute("opacity", f(p));
    // beside whoever is on screen, not over them
    move("photo", t < at(13) - .15 ? 330 : 930, 356 + (1 - p) * 30, " scale(1.4) rotate(" + (t < at(13) - .15 ? -3 : 2) + ")");
    n.note1.setAttribute("opacity", f(note1(t))); n.note2.setAttribute("opacity", f(note2(t)));

    const label = labels.find((l) => between(t, l.at, l.at + 1.9));
    n.label.innerHTML = label ? api.label(label, t - label.at, z, 1.9) : "";
  };
}
