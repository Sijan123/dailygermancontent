/*
 * A living room at Christmas: a window on a snowy village, the tree, two
 * armchairs and a low table between them.
 *
 * Draw order: PAINT inside <defs>, VIEW, ROOM, chair(), the people's backs,
 * chairFront(), TABLE. Sitters have their neck 118 in front of their chair's x.
 * LAID is the same table with a cloth and two plates, for a meal; then call
 * `alive(nodes, calm, LAID_CANDLE)`, because its candle stands somewhere else.
 * `alive(nodes)` returns the function that moves the snow, lights and candle.
 * All ids start with "lr".
 */

const n1 = (x) => x.toFixed(1);
const fade = (id, stops, box) => '<linearGradient id="' + id + '" ' + (box || 'x1="0" y1="0" x2="0" y2="1"') + '>' + colours(stops) + '</linearGradient>';
const round = (id, stops, box) => '<radialGradient id="' + id + '" ' + (box || "") + '>' + colours(stops) + '</radialGradient>';
const colours = (stops) => stops.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const ACROSS = 'x1="0" y1="0" x2="1" y2="0"';

function random(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
}

export const PAINT =
  fade("lrSky", [[0, "#5f7699"], [.45, "#a9aebd"], [.75, "#ecc6a4"], [1, "#f3d3a5"]]) +
  fade("lrSnow1", [[0, "#aeb9cb"], [1, "#cdd0d8"]]) + fade("lrSnow2", [[0, "#e9e6e6"], [1, "#b4bfd2"]]) +
  fade("lrWall", [[0, "#c4ae8c"], [.45, "#dccbab"], [1, "#c5b08e"]]) + fade("lrCeil", [[0, "#a8997f"], [1, "#d3c5aa"]]) +
  fade("lrPanel", [[0, "#e4dac5"], [1, "#b9ab92"]]) + fade("lrFloor", [[0, "#8a5f3d"], [1, "#5e3d27"]]) +
  fade("lrFrame", [[0, "#cfc6b4"], [.5, "#f7f2e7"], [1, "#c9bfac"]], ACROSS) + fade("lrGlass", [[0, "#fff", .18], [1, "#fff", 0]]) +
  fade("lrCurtain", [[0, "#7d3034"], [.2, "#a54b48"], [.35, "#83353a"], [.55, "#b35a53"], [.72, "#84363a"], [1, "#a24a47"]], ACROSS) +
  fade("lrChair", [[0, "#1d3430"], [.4, "#35564f"], [.75, "#4f766c"], [1, "#39594f"]], ACROSS) + fade("lrArm", [[0, "#66897e"], [.16, "#47695f"], [1, "#223b36"]]) +
  fade("lrWood", [[0, "#96653a"], [.55, "#c48f58"], [1, "#976539"]], ACROSS) + fade("lrShelf", [[0, "#a8764a"], [1, "#77502f"]]) +
  fade("lrTree", [[0, "#1d3a28"], [.55, "#37603c"], [1, "#264a30"]], ACROSS) +
  fade("lrMug", [[0, "#9d988c"], [.5, "#f5f0e4"], [1, "#d0c8b8"]], ACROSS) + fade("lrCandle", [[0, "#fff0c8"], [.3, "#eedfc0"], [1, "#c9b48e"]]) +
  fade("lrShade", [[0, "#f6d79a"], [1, "#fff0c4"]]) +
  round("lrRed", [[0, "#f08d78"], [.4, "#c03a37"], [1, "#6f1a20"]], 'cx=".64" cy=".32" r=".75"') +
  round("lrGold", [[0, "#fff0bd"], [.4, "#d9a441"], [1, "#80551c"]], 'cx=".64" cy=".32" r=".75"') +
  round("lrBulb", [[0, "#fffbe0", 1], [.18, "#ffe8a0", .95], [.45, "#ffca62", .35], [1, "#ffb640", 0]]) +
  round("lrWarm", [[0, "#ffe2a0", .6], [1, "#ffcf80", 0]]) + round("lrShadow", [[0, "#1d120a", .5], [1, "#1d120a", 0]]) +
  round("lrStar", [[0, "#fffbe0"], [1, "#f1b64c"]]) +
  round("lrGlow", [[0, "#ffdf9f", .15], [.6, "#ffc57d", .05], [1, "#111827", .42]], 'cx=".54" cy=".4" r=".64"') +
  '<pattern id="lrWeave" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M2,2h2M6.5,6.5h2" stroke="#b7cfc4" stroke-width="1.3" opacity=".25"/></pattern>' +
  '<pattern id="lrPaper" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M23,6L27,14L23,22L19,14ZM0,29L4,37L0,45L-4,37ZM46,29L50,37L46,45L42,37Z" fill="#8a6d44" opacity=".13"/></pattern>';

/* ---- outside ---- */

const FALL = 340;           // the snow repeats after this many units
function flakes(seed, count, size) {
  const r = random(seed);
  let one = "";
  for (let i = 0; i < count; i++) one += '<circle cx="' + n1(90 + r() * 470) + '" cy="' + n1(r() * FALL) + '" r="' + n1(size * (.6 + r() * .7)) + '"/>';
  return '<g>' + one + '</g><g transform="translate(0,' + -FALL + ')">' + one + '</g>';
}

function house(x, y, w, h, wall, lit) {
  return '<g transform="translate(' + x + "," + y + ')"><rect y="' + -h + '" width="' + w + '" height="' + h + '" fill="' + wall + '"/><rect y="' + -h + '" width="' + w * .3 + '" height="' + h + '" fill="#3b3f58" opacity=".28"/>' +
    '<path d="M-5,' + -h + "L" + w / 2 + "," + (-h - w * .55) + "L" + (w + 5) + "," + -h + 'Z" fill="#efedee"/><path d="M-5,' + -h + "L" + w / 2 + "," + (-h - w * .55) + "L" + (w / 2 + 3) + "," + -h + 'Z" fill="#b7c0d2"/>' +
    lit.map(([a, b]) => '<rect x="' + (w * a - 4) + '" y="' + (-h * b) + '" width="9" height="11" fill="#ffd477"/>').join("") + '</g>';
}

const fir = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0,-70L-20,-34H-10L-28,0H28L10,-34H20Z" fill="#4d6470"/><path d="M0,-70L-20,-34Q-4,-44 4,-60ZM-10,-34L-28,0Q-4,-14 6,-32Z" fill="#e6e8ee"/></g>';

export const VIEW =
  '<rect x="80" y="70" width="490" height="360" fill="url(#lrSky)"/><circle cx="470" cy="330" r="130" fill="url(#lrWarm)"/>' +
  '<path d="M80,330C160,282 230,300 300,318C380,276 470,284 570,322V430H80Z" fill="url(#lrSnow1)"/>' +
  [[110, 322, .5], [134, 316, .62], [250, 312, .5], [272, 316, .6], [545, 318, .6]].map((a) => fir(...a)).join("") +
  house(165, 352, 40, 30, "#b99c83", [[.3, .7], [.7, .7]]) + house(470, 350, 44, 34, "#c4a68b", [[.28, .7], [.7, .7]]) +
  '<rect x="428" y="282" width="22" height="70" fill="#cbb399"/><rect x="428" y="282" width="7" height="70" fill="#3b3f58" opacity=".28"/><path d="M424,282L439,232L454,282Z" fill="#6c7c90"/><path d="M439,232L454,282H444Z" fill="#eceaec"/><rect x="435" y="296" width="8" height="13" rx="4" fill="#ffd477"/>' +
  '<path d="M80,362C180,338 260,356 340,350C430,342 500,346 570,356V430H80Z" fill="url(#lrSnow2)"/>' + fir(120, 384, .95) + fir(534, 380, 1.05) +
  '<g data-s="lrSnowFar" fill="#fff" opacity=".7">' + flakes(17, 60, 1.5) + '</g><g data-s="lrSnowNear" fill="#fff" opacity=".9">' + flakes(41, 34, 2.7) + '</g>';

/* ---- the tree ---- */

function tree() {
  const r = random(77);
  const top = 82, tiers = 7;
  let shapes = "", dark = "", mid = "", lit = "", balls = "", chain = "";
  const bulbs = ["", "", "", ""];
  for (let i = tiers - 1; i >= 0; i--) {
    const y0 = top + i * 58 - (i ? 26 : 0), y1 = top + 78 + i * 62, w = 40 + i * 21;
    let edge = "";
    const teeth = 6 + i * 2;
    for (let q = 0; q <= teeth; q++) {
      const p = q / teeth, x = w - 2 * w * p, sag = Math.sin(p * Math.PI) * 13;
      edge += "L" + n1(x) + "," + n1(y1 + sag + (q % 2 ? -11 : 4) + r() * 5);
    }
    shapes += '<path d="M' + n1(-w * .72) + "," + (y1 + 16) + "Q0," + (y1 + 40) + " " + n1(w * .72) + "," + (y1 + 16) + "L0," + (y1 - 26) + 'Z" fill="#10231a" opacity=".5"/>' +
      '<path d="M0,' + y0 + edge + 'Z" fill="url(#lrTree)" stroke="#1c3826" stroke-width="2" stroke-linejoin="round"/>';
    let needles = "";
    for (let q = 0; q < 46 + i * 24; q++) {
      const p = Math.sqrt(r()), yy = y0 + 8 + (y1 - y0) * p, half = w * ((yy - y0) / (y1 - y0)) * .95, x = (r() * 2 - 1) * half;
      const d = "M" + n1(x) + "," + n1(yy) + "l" + n1((x / w) * 11 + (r() - .5) * 5) + "," + n1(7 + r() * 6);
      if (q % 3 === 0) dark += d; else if (x > half * .1 && q % 3 === 1) lit += d; else mid += d;
    }
    needles = '<path d="' + dark + '" stroke="#142c1e"/><path d="' + mid + '" stroke="#4c7a4a"/><path d="' + lit + '" stroke="#86a861"/>';
    dark = mid = lit = "";
    shapes += '<g fill="none" stroke-width="2" stroke-linecap="round" opacity=".8">' + needles + '</g>';
    if (i % 2) chain += '<path d="M' + n1(-w * .8) + "," + (y1 - 14) + "Q" + n1(w * .1) + "," + (y1 + 26) + " " + n1(w * .72) + "," + (y1 - 30) + '" fill="none" stroke="#e0b559" stroke-width="3.5" stroke-dasharray="1 6" stroke-linecap="round"/>';
    for (let q = 0; q < 1 + i * .6; q++) {
      const x = ((q + .5) / Math.ceil(1 + i * .6) * 2 - 1) * w * .8 + (r() - .5) * 14, y = y1 - 6 + r() * 10, s = 8 + r() * 4;
      balls += '<g transform="translate(' + n1(x) + "," + n1(y) + ')"><path d="M0,-' + n1(s + 6) + "V-" + n1(s) + '" stroke="#e8d6a4" stroke-width="1.6"/><circle r="' + n1(s) + '" fill="url(#' + ((q + i) % 2 ? "lrRed" : "lrGold") + ')"/><ellipse cx="' + n1(s * .35) + '" cy="' + n1(-s * .4) + '" rx="' + n1(s * .2) + '" ry="' + n1(s * .28) + '" fill="#fff" opacity=".75"/></g>';
    }
    for (let q = 0; q < 3 + i; q++) {
      const x = (r() * 2 - 1) * w * .72, y = y1 - 12 - r() * 30;
      bulbs[(q + i) % 4] += '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="13" fill="url(#lrBulb)"/>';
    }
  }
  let star = "";
  for (let q = 0; q < 10; q++) star += (q ? "L" : "M") + n1(Math.sin(q * Math.PI / 5) * (q % 2 ? 11 : 27)) + "," + n1(-Math.cos(q * Math.PI / 5) * (q % 2 ? 11 : 27));
  return '<g transform="translate(700,0)"><ellipse cy="300" rx="240" ry="290" fill="url(#lrWarm)" opacity=".45"/><path d="M-11,520V640H11V520Z" fill="#553723"/>' + shapes + chain + balls +
    bulbs.map((b, i) => '<g data-s="lrBulbs' + i + '">' + b + '</g>').join("") +
    '<circle cy="72" r="52" fill="url(#lrWarm)"/><path d="' + star + 'Z" transform="translate(0,72)" fill="url(#lrStar)" stroke="#b97f28" stroke-width="1.5" stroke-linejoin="round"/></g>';
}

/* ---- the room ---- */

function books(x, y, seed, count) {
  const r = random(seed), tones = ["#7b3b3c", "#35566b", "#b58a45", "#55694d", "#8b6d57", "#d6c8aa", "#46415e"];
  let out = "";
  for (let i = 0; i < count; i++) {
    const w = 11 + r() * 9, h = 48 + r() * 24, c = tones[Math.floor(r() * 7)];
    out += '<rect x="' + n1(x) + '" y="' + n1(y - h) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="1.5" fill="' + c + '"/><path d="M' + n1(x + 2) + "," + n1(y - h + 10) + "h" + n1(w - 4) + "M" + n1(x + 2) + "," + n1(y - 10) + "h" + n1(w - 4) + '" stroke="#f0dfb4" stroke-width="1.6" opacity=".6"/><rect x="' + n1(x) + '" y="' + n1(y - h) + '" width="3" height="' + n1(h) + '" fill="#000" opacity=".22"/>';
    x += w + 1;
  }
  return out;
}

/** A wrapped present behind the table. */
const wrapped = (x, y, w, h, paper, ribbon) => '<g transform="translate(' + x + "," + y + ')"><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="3" fill="' + paper + '"/><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w * .3 + '" height="' + h + '" fill="#000" opacity=".16"/><path d="M0,' + -h + 'V0" stroke="' + ribbon + '" stroke-width="10"/><path d="M0,' + -h + "C-26,-" + (h + 26) + " -34,-" + (h + 2) + " 0,-" + h + "C26,-" + (h + 26) + " 34,-" + (h + 2) + " 0,-" + h + 'Z" fill="' + ribbon + '"/></g>';

let boards = "";
for (let x = -80; x <= 1360; x += 120) boards += "M" + (640 + (x - 640) * .8) + ",622L" + (640 + (x - 640) * 1.25) + ",780";
let panels = "";
for (let x = -70; x < 1360; x += 150) panels += '<rect x="' + x + '" y="494" width="130" height="92" rx="3" fill="none" stroke="#9f927a" stroke-width="2"/><path d="M' + (x + 3) + ",583V497H" + (x + 127) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>';
const curtain = (x, flip) => '<g transform="translate(' + x + ',0) scale(' + (flip ? -1 : 1) + ',1)"><path d="M-46,64H44C40,180 34,300 8,376C2,430 6,520 14,602H-46Z" fill="#2a1a10" opacity=".22" transform="translate(9,4)"/><path d="M-46,64H44C40,180 34,300 8,376C2,430 6,520 14,602H-46Z" fill="url(#lrCurtain)"/><path d="M-30,66C-28,240 -34,300 -30,376M4,66C4,200 -4,300 -14,374M26,66C24,190 14,300 0,372M-30,392C-34,470 -30,540 -28,600M-8,392C-10,470 -6,540 -4,600" fill="none" stroke="#5f2126" stroke-width="3" opacity=".6"/><path d="M-46,370Q-14,386 11,370V386Q-14,402 -46,386Z" fill="#d6ab59"/></g>';

export const ROOM =
  '<path fill-rule="evenodd" d="M-80,-60H1360V780H-80ZM110,96V408H540V96Z" fill="url(#lrWall)"/><path fill-rule="evenodd" d="M-80,-60H1360V480H-80ZM110,96V408H540V96Z" fill="url(#lrPaper)"/>' +
  '<path d="M-80,-60H1360V26H-80Z" fill="url(#lrCeil)"/><path d="M-80,27H1360" stroke="#8f7f62" stroke-width="3"/><path d="M-80,32H1360" stroke="#fff6e0" stroke-width="3" opacity=".5"/>' +
  // window
  '<path d="M118,96V408M532,96V408M110,102H540M325,96V408M110,204H540" stroke="#4e4438" stroke-width="17" opacity=".25" transform="translate(4,4)"/><rect x="110" y="96" width="430" height="312" fill="none" stroke="url(#lrFrame)" stroke-width="18"/><path d="M325,96V408M110,204H540" stroke="#f1ebde" stroke-width="11"/><path d="M331,104V400M119,210H531" stroke="#b9ae99" stroke-width="2"/>' +
  '<path d="M150,398L270,108H330L210,398ZM400,398L520,108H532V140L426,398Z" fill="url(#lrGlass)"/><path d="M119,399C170,380 214,398 262,392C300,388 316,396 319,392V402H119ZM331,402V396C380,384 430,398 531,386V402Z" fill="#f7f7fa" opacity=".9"/>' +
  '<path d="M88,410H562L572,428H78Z" fill="#f6f0e2"/><path d="M78,428H572V435H78Z" fill="#a49780"/>' +
  // paper star in the window
  '<path d="M200,66V150" stroke="#6d5a45" stroke-width="1.6"/><circle cx="200" cy="182" r="74" fill="url(#lrWarm)"/><g transform="translate(200,182)" stroke="#b9791f" stroke-width="1" stroke-linejoin="round">' +
    Array.from({ length: 8 }, (_, i) => '<path d="M0,-40L9,-12L0,0L-9,-12Z" transform="rotate(' + (i * 45 + 22.5) + ')" fill="#e9a23c"/>').join("") + Array.from({ length: 8 }, (_, i) => '<path d="M0,-36L9,-10L0,0L-9,-10Z" transform="rotate(' + i * 45 + ')" fill="url(#lrStar)"/>').join("") + '</g>' +
  // lower wall and floor, behind the curtains
  '<rect x="-80" y="474" width="1440" height="140" fill="url(#lrPanel)"/><path d="M-80,475H1360" stroke="#fffaf0" stroke-width="5"/><path d="M-80,480H1360" stroke="#8f8269" stroke-width="2"/>' + panels +
  '<rect x="-80" y="602" width="1440" height="20" fill="#d8ccb4"/><path d="M-80,602H1360" stroke="#fff" stroke-width="2" opacity=".6"/><rect x="-80" y="620" width="1440" height="170" fill="url(#lrFloor)"/><path d="' + boards + '" stroke="#3f2818" stroke-width="2.5" opacity=".5"/>' +
  '<path d="M52,62H598" stroke="#6b4a2c" stroke-width="9" stroke-linecap="round"/><circle cx="52" cy="62" r="9" fill="#8a6239"/><circle cx="598" cy="62" r="9" fill="#8a6239"/>' + curtain(96) + curtain(554, true) +
  // shelf and picture
  '<path d="M986,170H1262V182H986Z" fill="#2a1a10" opacity=".25" transform="translate(6,12)"/>' + books(1000, 168, 9, 7) + books(1168, 168, 23, 5) +
  '<g transform="translate(1136,168)"><path d="M-22,0L-8,-44H8L22,0Z" fill="#a9423c"/><circle cy="-50" r="11" fill="#e4b58c"/><path d="M-12,-54L0,-82L12,-54Z" fill="#a9423c"/><path d="M-9,-45Q0,-20 9,-45Z" fill="#f3efe6"/><circle cy="-82" r="4" fill="#f3efe6"/></g>' +
  '<path d="M980,168H1268V180H980Z" fill="url(#lrShelf)"/><path d="M980,169H1268" stroke="#dcae7c" stroke-width="2"/>' +
  // lamp
  '<circle cx="1222" cy="300" r="190" fill="url(#lrWarm)"/><path d="M1222,330V640" stroke="#4d3b2a" stroke-width="7"/><path d="M1190,246H1254L1280,340H1164Z" fill="url(#lrShade)"/><path d="M1164,340H1280" stroke="#c89a4f" stroke-width="4"/>' +
  '<ellipse cx="640" cy="720" rx="520" ry="66" fill="#8b3b3b"/><ellipse cx="640" cy="720" rx="492" ry="56" fill="none" stroke="#d9b56c" stroke-width="5" stroke-dasharray="16 9" opacity=".7"/>' +
  tree() + wrapped(566, 640, 74, 92, "#476b86", "#ecd9a5") + wrapped(836, 640, 84, 102, "#577148", "#c0443f");

/** The chair behind a sitter; `dir` is the way it faces. */
export function chair(x, dir) {
  const body = "M-100,780C-112,560 -122,420 -112,262C-106,184 -34,176 -8,214C30,226 58,250 54,300C50,350 24,380 22,420C24,480 26,540 34,600L190,608C214,612 214,664 196,668L60,676V780Z";
  return '<g transform="translate(' + x + ',0) scale(' + dir + ',1)"><path d="' + body + '" fill="url(#lrChair)"/><path d="' + body + '" fill="url(#lrWeave)"/>' +
    '<path d="M-8,214C-22,300 -14,470 22,602" fill="none" stroke="#14231f" stroke-width="4" opacity=".55"/><path d="M-6,216C30,230 54,252 50,300C47,346 24,376 20,418" fill="none" stroke="#8fb0a3" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
    '<g fill="#17302a"><circle cx="-62" cy="290" r="5"/><circle cx="-58" cy="370" r="5"/><circle cx="-52" cy="450" r="5"/></g><path d="M-62,290L-58,370L-52,450M-108,300L-62,290L-20,300M-106,384L-58,370L-14,380" fill="none" stroke="#17302a" stroke-width="2.2" opacity=".5"/></g>';
}

/** Its near armrest, drawn over the sitter's hip and under the near arm. */
export function chairFront(x, dir) {
  const d = "M-92,790V566C-92,530 -60,520 -24,522L142,528C184,530 190,576 170,590C164,650 168,720 168,790Z";
  return '<g transform="translate(' + x + ',0) scale(' + dir + ',1)"><path d="' + d + '" fill="url(#lrArm)"/><path d="' + d + '" fill="url(#lrWeave)"/><path d="M-84,552C-70,530 -40,528 -20,529L140,535" fill="none" stroke="#a5c2b5" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M-86,592C-20,584 80,592 168,592" fill="none" stroke="#14231f" stroke-width="3" opacity=".6"/></g>';
}

export const TABLE =
  '<path d="M516,606H540L532,780H512ZM760,606H784L788,780H768Z" fill="#6d4627"/><path d="M500,612H800L770,640H530Z" fill="#1b1712" opacity=".25"/>' +
  '<path d="M494,560H806L834,596H466Z" fill="url(#lrWood)"/><path d="M490,566C570,562 700,571 810,565M484,574C590,580 700,569 818,576M476,584C580,578 700,590 826,583" fill="none" stroke="#6b431f" stroke-width="1.5" opacity=".5"/><path d="M590,560H716L700,596H556Z" fill="#fff3d6" opacity=".2"/>' +
  '<path d="M466,596H834V609Q834,616 826,616H474Q466,616 466,609Z" fill="#70481f"/><path d="M466,597.5H834" stroke="#e2b987" stroke-width="2.5"/>' +
  // biscuits
  '<ellipse cx="655" cy="583" rx="52" ry="8" fill="url(#lrShadow)"/><path d="M608,574H698Q692,586 672,587H634Q614,586 608,574Z" fill="#e9e3d6"/><ellipse cx="653" cy="574" rx="45" ry="6" fill="#f8f4ea"/>' +
  [[632, 571], [652, 573], [674, 571], [643, 564], [663, 564]].map(([x, y], i) => '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="5.5" fill="#a9713b"/><ellipse cx="' + x + '" cy="' + (y - 1.5) + '" rx="12" ry="4.6" fill="' + (i % 2 ? "#d9a45f" : "#f2e6d0") + '"/>').join("") +
  // candle
  '<ellipse cx="588" cy="580" rx="28" ry="6" fill="url(#lrShadow)"/><path d="M572,532H604V576Q588,583 572,576Z" fill="url(#lrCandle)"/><ellipse cx="588" cy="532" rx="16" ry="4" fill="#fff6da"/><path d="M588,532V522" stroke="#3a2a1a" stroke-width="2"/>' +
  '<circle data-s="lrHalo" cx="588" cy="512" r="66" fill="url(#lrWarm)"/><path data-s="lrFlame" d="M0,0C-9,-8 -4,-18 0,-28C5,-18 9,-8 0,0Z" fill="#ffce58"/>';

/** Laid for a meal: free between the plates, x 560 to 696 at y 592. */
export const LAID_CANDLE = [732, 514];
const plate = (x) => '<ellipse cx="' + (x + 3) + '" cy="588" rx="52" ry="9" fill="url(#lrShadow)"/><ellipse cx="' + x + '" cy="583" rx="48" ry="9.500" fill="#d9cfbd"/><ellipse cx="' + x + '" cy="581" rx="48" ry="9" fill="#fbf7ee"/><ellipse cx="' + x + '" cy="581" rx="31" ry="5.500" fill="#eee6d6"/><ellipse cx="' + x + '" cy="581" rx="44" ry="8" fill="none" stroke="#b8433f" stroke-width="1.6"/>';
let folds = "";
for (let x = 480; x < 820; x += 48) folds += "M" + x + ",606Q" + (x - 5) + ",650 " + (x + (x - 640) * .03) + ",694";
export const LAID =
  '<path d="M486,640H508L504,790H484ZM772,640H794L798,790H778Z" fill="#6d4627"/>' +
  '<path d="M494,556H806L840,598H460Z" fill="#fbf5e8"/><path d="M494,556H806L812,563H488Z" fill="#fff" opacity=".7"/><path d="M520,560L500,596M640,558V596M760,560L786,596" stroke="#e3d8c2" stroke-width="2"/>' +
  '<path d="M460,598H840L846,692Q826,704 806,694T766,694T726,694T686,694T646,694T606,694T566,694T526,694T486,694Q470,702 454,692Z" fill="#efe6d3"/><path d="' + folds + '" fill="none" stroke="#cfc2a8" stroke-width="5" opacity=".6"/><path d="M460,599H840" stroke="#fffdf6" stroke-width="3"/><path d="M456,672H845" stroke="#b8433f" stroke-width="7"/><path d="M456,661H845" stroke="#b8433f" stroke-width="2"/>' +
  plate(508) + plate(780) +
  // cutlery and a small fir twig
  '<path d="M556,586L544,570M716,586L728,572" stroke="#8d949c" stroke-width="3.500" stroke-linecap="round"/>' +
  '<ellipse cx="734" cy="569" rx="24" ry="5" fill="url(#lrShadow)"/><path d="M720,520H746V564Q733,570 720,564Z" fill="url(#lrCandle)"/><ellipse cx="733" cy="520" rx="13" ry="3.400" fill="#fff6da"/><path d="M732,520V511" stroke="#3a2a1a" stroke-width="2"/><path d="M706,570L758,564M712,569l-7,-7M722,568l-6,-8M744,566l6,-8M752,565l8,-5M728,568l-2,-7" stroke="#3f6a45" stroke-width="3.400" stroke-linecap="round"/><circle cx="716" cy="567" r="4" fill="url(#lrRed)"/><circle cx="748" cy="565" r="4" fill="url(#lrRed)"/>' +
  '<circle data-s="lrHalo" cx="732" cy="498" r="60" fill="url(#lrWarm)"/><path data-s="lrFlame" d="M0,0C-9,-8 -4,-18 0,-28C5,-18 9,-8 0,0Z" fill="#ffce58"/>';

export const GLOW = '<rect x="-80" y="-60" width="1440" height="840" fill="url(#lrGlow)" style="pointer-events:none"/>';

/** `n` holds the nodes by data-s name. With `calm` they hold still. */
export function alive(n, calm, candle = [588, 527]) {
  return (time) => {
    const t = calm ? 0 : time;
    n.lrSnowFar.setAttribute("transform", "translate(" + n1(Math.sin(t * .5) * 8) + "," + n1(80 + (t * 24) % FALL) + ")");
    n.lrSnowNear.setAttribute("transform", "translate(" + n1(Math.sin(t * .7 + 1) * 12) + "," + n1(80 + (t * 42) % FALL) + ")");
    for (let i = 0; i < 4; i++) n["lrBulbs" + i].setAttribute("opacity", (.72 + .28 * Math.sin(t * 1.3 + i * 1.6)).toFixed(2));
    const w = Math.sin(t * 9) * .5 + Math.sin(t * 5.3) * .5;
    n.lrFlame.setAttribute("transform", "translate(" + candle + ") rotate(" + n1(w * 5) + ") scale(1," + (1 + w * .08).toFixed(3) + ")");
    n.lrHalo.setAttribute("opacity", (.7 + w * .12).toFixed(2));
  };
}
