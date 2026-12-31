/*
 * A living room on New Year's Eve, for people standing at a buffet: a big window on the night town with
 * fireworks between them, a frosted door with guests dancing behind it on the left, a clock, foil numbers and balloons
 * on the right, string lights above.
 *
 * Draw order: PAINT in <defs>, ROOM, the people's backs, BUFFET, what stands on it (at y 556, or BEHIND it at 536),
 * the arms, GLOW. Neck height is y 225, x about 400 and 890; what hands should reach stands at x 440 to 600.
 * alive(n, calm)(t, { minutes: of the clock, since: seconds since the fireworks began }). `burst` draws one rocket. Ids start with "pt".
 */

import { dial, setHands } from "./cinema.js";

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const TABLE = 556, BEHIND = 536;
export const PAINT =
  fade("ptWall", [[0, "#1f4a55"], [.6, "#2f6a70"], [1, "#25545c"]]) + fade("ptSky", [[0, "#0b1233"], [.6, "#233266"], [1, "#4a4f86"]]) + fade("ptFrame", [[0, "#cfc6b4"], [.5, "#fbf6ea"], [1, "#c9bfac"]], true) + fade("ptDoor", [[0, "#8a5a36"], [1, "#5f3a20"]]) + fade("ptFrost", [[0, "#ffe2a4"], [1, "#f0a95e"]]) +
  fade("ptCloth", [[0, "#f7f1e4"], [1, "#cfc3ac"]]) + fade("ptTop", [[0, "#fffdf6"], [1, "#eee4d0"]]) + fade("ptGold", [[0, "#fff0b8"], [.45, "#e2b04a"], [1, "#94651d"]]) + fade("ptSilver", [[0, "#ffffff"], [.5, "#b9c4d2"], [1, "#75839a"]]) + fade("ptCurtain", [[0, "#5c2440"], [.3, "#93405f"], [.55, "#6d2b4a"], [.8, "#a34c69"], [1, "#662846"]], true) +
  round("ptLamp", [[0, "#ffe9b0", .95], [.3, "#ffce78", .4], [1, "#ffb850", 0]]) + round("ptWarm", [[0, "#ffd88f", .5], [1, "#ffc870", 0]]) + round("ptShade", [[0, "#140d18", .5], [1, "#140d18", 0]]) + '<radialGradient id="ptEdge" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#ffdf9f" stop-opacity=".12"/><stop offset=".6" stop-color="#ffc57d" stop-opacity=".03"/><stop offset="1" stop-color="#0c1020" stop-opacity=".5"/></radialGradient>' +
  '<pattern id="ptPaper" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M32,8Q44,24 32,40Q20,24 32,8ZM0,40Q12,56 0,72Q-12,56 0,40ZM64,40Q76,56 64,72Q52,56 64,40ZM0,-24Q12,-8 0,8Q-12,-8 0,-24ZM64,-24Q76,-8 64,8Q52,-8 64,-24Z" fill="#8fc7c2" opacity=".1"/></pattern><clipPath id="ptPane"><rect x="506" y="82" width="282" height="336"/></clipPath><clipPath id="ptGlass"><rect x="62" y="118" width="176" height="360" rx="8"/></clipPath>';

/** One rocket going off: 24 sparks round 0,0, for `spark`. */
export const burst = (key, tone, tone2) => '<g data-s="' + key + '">' + Array.from({ length: 24 }, (_, i) => '<path d="M0,0H' + (i % 2 ? 15 : 9) + '" stroke="' + (i % 3 ? tone : tone2) + '" stroke-width="' + (i % 2 ? 3.4 : 5) + '" stroke-linecap="round"/>').join("") + '</g>';
/** Poses it: `age` in seconds since the bang, up to 1.7. */
export function spark(node, x, y, size, age) {
  const on = age >= 0 && age < 1.7; node.style.display = on ? "" : "none"; if (!on) return;
  const p = age / 1.7, out = 1 - Math.pow(1 - p, 3); node.setAttribute("transform", "translate(" + n1(x) + "," + n1(y + p * p * 26) + ") scale(" + size.toFixed(2) + ")"); node.setAttribute("opacity", n1(Math.min(1, (1 - p) * 1.8)));
  [...node.children].forEach((e, i) => e.setAttribute("transform", "rotate(" + i * 15 + ") translate(" + n1(out * (i % 2 ? 96 : 58)) + ",0)"));
}

const snowHouse = (x, w, h, wall, lit) => '<g transform="translate(' + x + ',420)"><rect y="' + -h + '" width="' + w + '" height="' + h + '" fill="' + wall + '"/><path d="M-7,' + -h + "L" + w / 2 + "," + (-h - w * .6) + "L" + (w + 7) + "," + -h + 'Z" fill="#c3cfe8"/><path d="M-7,' + -h + "L" + w / 2 + "," + (-h - w * .6) + "L" + (w / 2 + 5) + "," + -h + 'Z" fill="#8496c4"/>' + lit.map(([a, b]) => '<rect x="' + n1(w * a) + '" y="' + n1(-h * b) + '" width="12" height="16" fill="#ffd477"/>').join("") + '</g>';
const r0 = random(12);
const VIEW = '<g clip-path="url(#ptPane)"><rect x="500" y="76" width="294" height="346" fill="url(#ptSky)"/><g fill="#fff">' + Array.from({ length: 34 }, () => '<circle cx="' + n1(506 + r0() * 282) + '" cy="' + n1(84 + r0() * 200) + '" r="' + n1(.7 + r0() * 1.1) + '" opacity="' + n1(.3 + r0() * .6) + '"/>').join("") + '</g>' + burst("ptFire0", "#ffd45e", "#fff6d0") + burst("ptFire1", "#ff7a8a", "#ffd0d6") + burst("ptFire2", "#7fe0ff", "#e4faff") + burst("ptFire3", "#b9f08a", "#ffffff") +
  '<path d="M500,350Q580,310 660,336T800,322V430H500Z" fill="#5a6a9c"/>' + '<path d="M690,420V290H716V420Z" fill="#5c5a80"/><path d="M684,292L703,226L722,292Z" fill="#9fb0d6"/><circle cx="703" cy="306" r="8" fill="#ffe9b0"/>' + snowHouse(508, 58, 62, "#5a4f78", [[.2, .7], [.62, .7]]) + snowHouse(588, 70, 78, "#6b5a80", [[.16, .76], [.6, .76], [.6, .36]]) + snowHouse(732, 66, 66, "#54507a", [[.2, .7], [.6, .4]]) + '<path d="M500,404Q600,386 700,400T800,392V430H500Z" fill="#aab9dc"/></g>';
const WINDOW = VIEW + '<path d="M520,418L640,82H680L560,418ZM700,418L780,190V280L740,418Z" fill="#fff" opacity=".06"/><rect x="506" y="82" width="282" height="336" fill="none" stroke="url(#ptFrame)" stroke-width="16"/><path d="M647,88V412" stroke="#f1ebde" stroke-width="11"/><path d="M653,92V410" stroke="#a89d88" stroke-width="2"/><path d="M484,424H810L818,442H476Z" fill="#f6f0e2"/><path d="M476,442H818V449H476Z" fill="#a49780"/>' +
  [[1, 478], [-1, 816]].map(([s, x]) => '<g transform="translate(' + x + ',0) scale(' + s + ',1)"><path d="M-34,52H40C38,150 34,240 14,300C8,360 12,440 18,520H-34Z" fill="url(#ptCurtain)"/><path d="M-18,54C-16,200 -20,260 -18,300M8,54C8,180 2,250 -6,298M-16,318C-20,400 -16,460 -14,518M2,318C0,400 4,460 6,518" fill="none" stroke="#3f1730" stroke-width="3" opacity=".5"/><path d="M-34,294Q-8,312 16,296V310Q-8,326 -34,308Z" fill="url(#ptGold)"/></g>').join("") + '<path d="M430,50H866" stroke="#c9963c" stroke-width="8" stroke-linecap="round"/><circle cx="430" cy="50" r="9" fill="url(#ptGold)"/><circle cx="866" cy="50" r="9" fill="url(#ptGold)"/>';

/* Somebody dancing behind the frosted glass, seen from the hips up; the head is at 0,-150. */
const dancer = (key, hair) => '<g data-s="' + key + '" fill="#8a4a2c" opacity=".55"><path d="M-40,120C-46,10 -44,-86 -20,-104H20C44,-86 46,10 40,120Z"/><circle cy="-140" r="31"/>' + hair + '<path d="M-34,-84C-64,-110 -66,-150 -50,-182M34,-84C66,-104 72,-140 58,-172" fill="none" stroke="#8a4a2c" stroke-width="20" stroke-linecap="round"/></g>';
const DOOR = '<rect x="30" y="86" width="240" height="560" fill="#3f2716"/><rect x="42" y="98" width="216" height="548" fill="url(#ptDoor)"/><g clip-path="url(#ptGlass)"><rect x="62" y="118" width="176" height="360" fill="url(#ptFrost)"/><circle cx="150" cy="170" r="130" fill="url(#ptLamp)"/>' + dancer("ptDancer0", '<path d="M-34,-140C-40,-190 40,-190 34,-140C44,-110 40,-96 34,-90L30,-140H-30L-34,-90C-42,-100 -42,-120 -34,-140Z"/>') + dancer("ptDancer1", '<path d="M-34,-150C-34,-192 34,-192 34,-150Z"/>') + '<g stroke="#fff" stroke-width="2" opacity=".16">' + Array.from({ length: 16 }, (_, i) => '<path d="M' + (66 + i * 11) + ',118V478"/>').join("") + '</g></g><rect x="62" y="118" width="176" height="360" rx="8" fill="none" stroke="#3f2716" stroke-width="7"/><path d="M150,118V478M62,298H238" stroke="#5f3a20" stroke-width="8"/><rect x="70" y="500" width="160" height="130" rx="6" fill="none" stroke="#3f2716" stroke-width="4"/><path d="M236,520h-26" stroke="#e2b04a" stroke-width="9" stroke-linecap="round"/>';

const balloon = (key, x, y, s, fill) => '<g data-s="' + key + '"><g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0,56Q-14,110 6,170T0,260" fill="none" stroke="#e8dcc0" stroke-width="2.500" opacity=".7"/><path d="M0,54C-34,34 -46,2 -44,-18C-42,-46 -22,-60 0,-60S42,-46 44,-18C46,2 34,34 0,54Z" fill="' + fill + '"/><path d="M-8,60L0,50L8,60Z" fill="' + fill + '"/><path d="M16,-44Q32,-34 32,-12" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/></g></g>';
const digit = (x, y, r, c) => '<g transform="translate(' + x + "," + y + ") rotate(" + r + ')"><text x="3" y="5" font-size="104" font-weight="700" text-anchor="middle" fill="#0c1a24" opacity=".35" font-family="IBM Plex Sans,sans-serif">' + c + '</text><text font-size="104" font-weight="700" text-anchor="middle" fill="url(#ptGold)" stroke="#7a5216" stroke-width="3" stroke-linejoin="round" paint-order="stroke" font-family="IBM Plex Sans,sans-serif">' + c + '</text><path d="M-18,-66Q-4,-76 12,-68" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>';
const LIGHTS = Array.from({ length: 27 }, (_, i) => [-40 + i * 52, 26 + Math.sin((i % 9) / 9 * Math.PI) * 24]);
const strings = '<path d="M' + LIGHTS.map(([x, y]) => n1(x) + "," + n1(y - 7)).join("L") + '" fill="none" stroke="#16323a" stroke-width="3"/>' + [0, 1, 2].map((k) => '<g data-s="ptLights' + k + '">' + LIGHTS.filter((_, i) => i % 3 === k).map(([x, y]) => '<circle cx="' + n1(x) + '" cy="' + n1(y + 2) + '" r="26" fill="url(#ptLamp)"/><ellipse cx="' + n1(x) + '" cy="' + n1(y + 2) + '" rx="5.500" ry="8" fill="' + ["#fff0b8", "#ffc2b0", "#c8f0e4"][k] + '"/>').join("") + '</g>').join("");

export const ROOM = '<rect x="-80" y="-60" width="1440" height="840" fill="url(#ptWall)"/><rect x="-80" y="-60" width="1440" height="840" fill="url(#ptPaper)"/><circle cx="150" cy="300" r="330" fill="url(#ptWarm)"/>' + DOOR + WINDOW +
  '<g transform="translate(1136,166)"><circle cx="5" cy="9" r="80" fill="#0c1a24" opacity=".35"/><circle r="80" fill="url(#ptGold)"/><circle r="71" fill="#5f431a"/><g transform="scale(.68)">' + dial("ptClock") + '</g></g>' + digit(1004, 392, -7, 2) + digit(1078, 380, 4, 0) + digit(1152, 392, -4, 2) + digit(1222, 380, 7, 7) +
  balloon("ptBall0", 338, 176, .9, "#d9566e") + balloon("ptBall1", 1262, 210, .9, "#e2b04a") + strings + '<path d="M-80,486H1360" stroke="#1b424c" stroke-width="5"/><path d="M-80,491H1360" stroke="#5f9a9c" stroke-width="2" opacity=".6"/>';

let folds = ""; for (let x = -40; x < 1330; x += 92) folds += "M" + x + ",590Q" + (x - 9) + ",660 " + (x + (x - 640) * .05) + ",740";
let starry = ""; { const r = random(29); for (let i = 0; i < 30; i++) starry += '<path transform="translate(' + n1(r() * 1300) + "," + n1(606 + r() * 100) + ") scale(" + n1(.5 + r() * .6) + ')" d="M0,-10L2.600,-3L10,-3L4,2L6.300,9.500L0,5L-6.300,9.500L-4,2L-10,-3L-2.600,-3Z" fill="#d9a83e" opacity=".75"/>'; }
export const BUFFET = '<path d="M-80,512H1360V580H-80Z" fill="url(#ptTop)"/><path d="M-80,513H1360" stroke="#fff" stroke-width="3"/><path d="M-80,578H1360V780H-80Z" fill="url(#ptCloth)"/><path d="' + folds + '" fill="none" stroke="#b5a88e" stroke-width="6" opacity=".45"/><path d="M-80,579H1360" stroke="#fffdf6" stroke-width="4"/>' + starry + '<path d="M-80,592H1360" stroke="#d9a83e" stroke-width="4"/>';
export const GLOW = '<rect x="-80" y="-60" width="1440" height="840" fill="url(#ptEdge)" style="pointer-events:none"/>';

const SKY = [[566, 170, .8, 0, 0], [724, 142, .74, 1.1, 1], [612, 128, .66, 2, 2], [752, 214, .6, 2.7, 3]];
export function alive(n, calm) {
  return (time, s) => {
    const t = calm ? 0 : time;
    for (let i = 0; i < 3; i++) n["ptLights" + i].setAttribute("opacity", (.72 + .28 * Math.sin(t * 1.6 + i * 2.1)).toFixed(2));
    [0, 1].forEach((i) => { n["ptDancer" + i].setAttribute("transform", "translate(" + n1([112, 196][i] + Math.sin(t * 2 + i * 2) * 15) + "," + n1([392, 404][i] - Math.abs(Math.sin(t * 6.3 + i)) * 9) + ") rotate(" + n1(Math.sin(t * 3.15 + i * 2) * 6) + ") scale(" + (i ? .92 : 1) + ")"); n["ptBall" + i].setAttribute("transform", "rotate(" + n1(Math.sin(t * .8 + i * 2) * 1.6) + "," + [338, 1262][i] + ",440)"); });
    setHands(n, "ptClock", s.minutes);
    SKY.forEach(([x, y, z, d, k]) => { const age = s.since == null || s.since < 0 ? -1 : calm ? .8 : (s.since - d + 3.4) % 3.4; spark(n["ptFire" + k], x, y, z, s.since < d && !calm ? -1 : age); });
  };
}
