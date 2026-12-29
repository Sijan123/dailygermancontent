/*
 * A small clothes shop on a winter's day: a rail of coats on the left, shelves of jumpers, a
 * mirror in the middle, a hat stand, and on the right the shop window with snow and the street.
 *
 * Draw order: PAINT inside <defs>, ROOM, the people's backs, TABLE, things and arms, GLOW.
 * People stand: neck at y 225, about x 400 and 890, facing each other with the mirror between
 * them. Things stand on the table at about y 512, x 180 to 1060; a hand rests at [70, 256] and
 * [130, 236]. `alive(nodes, calm)` returns at(t). Ids start with "cs".
 */

const n1 = (x) => x.toFixed(1);
const colours = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + colours(l) + '</linearGradient>';
const round = (id, l, box) => '<radialGradient id="' + id + '" ' + (box || "") + '>' + colours(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

export const PAINT =
  fade("csWall", [[0, "#cbb9a4"], [.5, "#ead9c2"], [1, "#cfb99c"]]) + fade("csLow", [[0, "#5b6f7c"], [1, "#3f525f"]]) + fade("csCeil", [[0, "#a4937f"], [1, "#d9c8b0"]]) + fade("csFloor", [[0, "#a47c57"], [1, "#6d4e36"]]) +
  fade("csWood", [[0, "#9a6a40"], [.5, "#c08c5a"], [1, "#8d5f38"]], true) + fade("csTop", [[0, "#d9a976"], [.5, "#c4915d"], [1, "#a07040"]]) + fade("csFront", [[0, "#7d5432"], [.25, "#69452a"], [1, "#38230f"]]) + fade("csBrass", [[0, "#8a6427"], [.45, "#f3d68a"], [1, "#8f6a2c"]], true) +
  fade("csGlass", [[0, "#dfeaf0"], [.5, "#b9ccd8"], [1, "#d3e0e6"]]) + fade("csShine", [[0, "#fff", .5], [1, "#fff", 0]]) + fade("csSky", [[0, "#8fadc9"], [.7, "#d9e2e6"], [1, "#f4e6cd"]]) + fade("csSnow", [[0, "#ffffff"], [1, "#b9c8dd"]]) + fade("csFrame", [[0, "#3f525f"], [.5, "#6d8491"], [1, "#3f525f"]], true) + fade("csFold", [[0, "#fff", .28], [.4, "#fff", 0], [1, "#1d120a", .32]], true) +
  round("csWarm", [[0, "#fff1c4", .75], [1, "#ffe7a8", 0]]) + round("csShadow", [[0, "#1d120a", .45], [1, "#1d120a", 0]]) + round("csGlow", [[0, "#fff4d6", .12], [.6, "#ffe7bd", .03], [1, "#1a1420", .42]], 'cx=".5" cy=".38" r=".66"') +
  '<pattern id="csPaper" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M23,8l7,15l-7,15l-7,-15Z" fill="none" stroke="#b39a7b" stroke-width="2" opacity=".28"/></pattern><pattern id="csGrain" width="180" height="16" patternUnits="userSpaceOnUse"><path d="M0,5Q50,1 96,6T180,5M20,12Q80,9 150,13" fill="none" stroke="#74491f" stroke-width="1.6" opacity=".4"/></pattern>';

/* ---- on the left: coats on a rail ---- */

const coat = (x, c, d, len, i) => '<g transform="translate(' + x + ',158)"><path d="M0,-14V0M0,-14q8,-10 0,-16" fill="none" stroke="#7d8790" stroke-width="4" stroke-linecap="round"/><path d="M-6,0C-26,6 -40,18 -42,34L-46,' + len + "Q0," + (len + 12) + " 46," + len + 'L42,34C40,18 26,6 6,0Z" fill="' + c + '" stroke="' + d + '" stroke-width="3"/><path d="M-6,0C-26,6 -40,18 -42,34L-46,' + len + "Q0," + (len + 12) + " 46," + len + 'L42,34C40,18 26,6 6,0Z" fill="url(#csFold)"/><path d="M0,6V' + (len + 4) + "M-20,50V" + (len - 10) + "M22,60V" + (len - 14) + '" stroke="' + d + '" stroke-width="3" opacity=".5"/>' + (i % 2 ? '<g fill="' + d + '"><circle cx="8" cy="50" r="4"/><circle cx="8" cy="90" r="4"/><circle cx="8" cy="130" r="4"/></g>' : "") + '</g>';
const RAIL = '<path d="M20,146V640M290,146V640" stroke="url(#csBrass)" stroke-width="10"/><path d="M6,140H304" stroke="url(#csBrass)" stroke-width="12" stroke-linecap="round"/>' + [[52, "#7a4456", "#4d2636", 330], [96, "#4a6a86", "#2c4258", 300], [138, "#b98b4e", "#7d5a2a", 340], [180, "#5d7a5a", "#38503a", 290], [222, "#8a4a3c", "#57291f", 326], [262, "#5a5470", "#373248", 308]].map(([x, c, d, l], i) => coat(x, c, d, l, i)).join("");

/* ---- shelves with folded jumpers ---- */

const pile = (x, y, tones) => tones.map((c, i) => '<g transform="translate(' + x + "," + (y - i * 21) + ')"><rect x="-40" y="-21" width="80" height="20" rx="8" fill="' + c + '" stroke="#3a2a22" stroke-opacity=".45" stroke-width="2"/><path d="M-30,-11H26" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/></g>').join("");
const SHELVES = '<path d="M452,120H598V470H452Z" fill="#7d5636"/><path d="M462,130H588V460H462Z" fill="#5a3b23"/><path d="M452,238H598V250H452ZM452,352H598V364H452Z" fill="url(#csWood)"/><path d="M446,112H604V130H446ZM446,460H604V474H446Z" fill="url(#csWood)" stroke="#5a3b23" stroke-width="2"/>' + pile(525, 238, ["#4f8fa8", "#e4d5b4", "#a8404f"]) + pile(525, 352, ["#5d7a5a", "#d9883c", "#6a5f8f", "#e4d5b4"]) + pile(525, 460, ["#8a4a3c", "#7fa7b8", "#c9a24e"]);

/* ---- the mirror, and lamps ---- */

const MIRROR = '<ellipse cx="690" cy="636" rx="96" ry="12" fill="url(#csShadow)"/><path d="M640,640L672,560M742,640L710,560" stroke="#6b4526" stroke-width="12" stroke-linecap="round"/><path d="M626,600V204Q626,128 691,128Q756,128 756,204V600Z" fill="url(#csWood)" stroke="#5a3b23" stroke-width="3"/><path d="M640,588V206Q640,142 691,142Q742,142 742,206V588Z" fill="url(#csGlass)"/><path d="M646,520L736,250V330L660,560ZM646,420L720,190L734,210L648,470Z" fill="url(#csShine)"/>';
const lamp = (x) => '<path d="M' + x + ',-60V40" stroke="#4a3a2c" stroke-width="4"/><path d="M' + (x - 44) + ",74Q" + (x - 40) + ",36 " + x + ",36Q" + (x + 40) + ",36 " + (x + 44) + ',74Z" fill="#3f525f"/><ellipse cx="' + x + '" cy="75" rx="44" ry="9" fill="#fff0c4"/><ellipse cx="' + x + '" cy="110" rx="200" ry="170" fill="url(#csWarm)"/>';

/* ---- the shop window ---- */

const FALL = 380;
const flakes = (() => { const r = random(71); let o = ""; for (let i = 0; i < 44; i++) o += '<circle cx="' + n1(1000 + r() * 320) + '" cy="' + n1(r() * FALL) + '" r="' + n1(1.5 + r() * 2.2) + '"/>'; return '<g>' + o + '</g><g transform="translate(0,-' + FALL + ')">' + o + '</g>'; })();
const WINDOW = '<clipPath id="csPane"><path d="M1024,96H1330V470H1024Z"/></clipPath><g clip-path="url(#csPane)"><rect x="1010" y="80" width="330" height="410" fill="url(#csSky)"/><path d="M1010,480V230L1060,186L1110,230V200H1190V170L1250,130L1310,170V480Z" fill="#b98a74"/><path d="M1004,236L1060,184L1116,236L1106,240L1060,200L1014,240ZM1184,176L1250,126L1316,176L1306,182L1250,142L1194,182ZM1110,204V194H1190V204Z" fill="url(#csSnow)"/><g fill="#ffe2a0" stroke="#7d5636" stroke-width="3"><rect x="1036" y="250" width="26" height="34"/><rect x="1078" y="250" width="26" height="34"/><rect x="1128" y="226" width="26" height="34"/><rect x="1218" y="206" width="28" height="36"/><rect x="1262" y="206" width="28" height="36"/><rect x="1218" y="270" width="28" height="36"/><rect x="1262" y="270" width="28" height="36"/><rect x="1036" y="316" width="26" height="34"/><rect x="1128" y="300" width="26" height="34"/></g><path d="M1010,420Q1150,404 1340,422V490H1010Z" fill="url(#csSnow)"/><g data-s="csFlakes" fill="#fff" opacity=".95">' + flakes + '</g><path d="M1040,470L1180,96H1230L1100,470Z" fill="url(#csShine)" opacity=".5"/></g>' +
  '<path d="M1024,96H1340V470H1024Z" fill="none" stroke="url(#csFrame)" stroke-width="18"/><path d="M1010,470H1340V492H1010Z" fill="#6d8491"/><path d="M1010,492H1340V499H1010Z" fill="#2f3f4a"/>';
const SIGN = '<g transform="translate(1136,54)"><path d="M-80,-120V-20M80,-120V-20" stroke="#7d8790" stroke-width="4"/><rect x="-118" y="-26" width="236" height="50" rx="10" fill="#8f3a44" stroke="#fff6e6" stroke-width="4"/><text y="10" font-size="28" text-anchor="middle" fill="#fff6e6" ' + FONT + '>Mode Knopf</text></g>';

export const ROOM = '<rect x="-80" y="-60" width="1440" height="720" fill="url(#csWall)"/><rect x="-80" y="-60" width="1440" height="560" fill="url(#csPaper)"/><path d="M-80,-60H1360V20H-80Z" fill="url(#csCeil)"/><path d="M-80,21H1360" stroke="#8a7760" stroke-width="3"/><path d="M-80,500H1360V640H-80Z" fill="url(#csLow)"/><path d="M-80,494H1360V506H-80Z" fill="#f0e2ca"/><path d="M-80,640H1360V790H-80Z" fill="url(#csFloor)"/><path d="M-80,630H1360" stroke="#f0e2ca" stroke-width="12"/>' +
  WINDOW + SIGN + RAIL + SHELVES + MIRROR + lamp(400) + lamp(890);

/** The table in front, with a pile of jumpers on the left and a stand with hats on the right. */
export const TABLE = (() => {
  let boards = ""; for (let x = 160; x < 1090; x += 118) boards += '<path d="M' + x + ',566V760" stroke="#2f1c0c" stroke-width="4" opacity=".6"/><path d="M' + (x + 5) + ',566V760" stroke="#c4915d" stroke-width="2" opacity=".3"/>';
  const hat = (y, c, d) => '<path d="M-34,' + y + "C-38," + (y - 44) + " -16," + (y - 58) + " 0," + (y - 58) + "C16," + (y - 58) + " 38," + (y - 44) + " 34," + y + 'Z" fill="' + c + '" stroke="' + d + '" stroke-width="2.500"/><rect x="-38" y="' + (y - 14) + '" width="76" height="17" rx="8" fill="' + c + '" stroke="' + d + '" stroke-width="2.500"/><path d="M-14,' + (y - 18) + "V" + (y - 50) + "M0," + (y - 18) + "V" + (y - 54) + "M14," + (y - 18) + "V" + (y - 50) + '" stroke="' + d + '" stroke-width="2.500" opacity=".5"/>';
  return '<path d="M140,540H1100V800H140Z" fill="url(#csFront)"/>' + boards + '<path d="M140,538H1100V562H140Z" fill="#1d1006" opacity=".5"/><path d="M150,486H1090L1130,530H110Z" fill="url(#csTop)"/><path d="M150,486H1090L1130,530H110Z" fill="url(#csGrain)"/><path d="M150,487H1090" stroke="#ffe3bd" stroke-width="3" opacity=".7"/><path d="M110,530H1130V542Q1130,549 1122,549H118Q110,549 110,542Z" fill="#7d5432"/><path d="M110,531H1130" stroke="#f0c391" stroke-width="2.5"/>' +
    '<g transform="translate(204,514)"><ellipse cx="3" cy="2" rx="56" ry="7" fill="url(#csShadow)"/>' + ["#3f6f86", "#c9b48e", "#7a4456"].map((c, i) => '<rect x="' + (-50 + i * 2) + '" y="' + (-24 - i * 23) + '" width="' + (100 - i * 4) + '" height="24" rx="9" fill="' + c + '" stroke="#2a1a14" stroke-opacity=".5" stroke-width="2"/><path d="M-36,' + (-12 - i * 23) + 'H30" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>').join("") + '</g>' +
    '<g transform="translate(1062,514)"><ellipse cx="3" cy="2" rx="40" ry="6" fill="url(#csShadow)"/><path d="M-26,0H26M0,0V-60" stroke="url(#csBrass)" stroke-width="9" stroke-linecap="round"/>' + hat(-44, "#c9574a", "#7d2c2c") + '</g>';
})();
export const GLOW = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#csGlow)" style="pointer-events:none"/>';

/** A paper bag from the shop, its bottom at 0,0, 112 high; draw what is inside before it. */
export const BAG = '<path d="M-50,-112H50L56,0H-56Z" fill="#d9b98a" stroke="#8a6437" stroke-width="3" stroke-linejoin="round"/><path d="M30,-112H50L56,0H40Z" fill="#8a6437" opacity=".25"/><circle cy="-52" r="24" fill="#8f3a44"/><g fill="#fff6e6"><circle cx="-7" cy="-59" r="3.500"/><circle cx="7" cy="-59" r="3.500"/><circle cx="-7" cy="-45" r="3.500"/><circle cx="7" cy="-45" r="3.500"/></g><circle cy="-52" r="17" fill="none" stroke="#fff6e6" stroke-width="2.500"/>';

export function alive(n, calm) {
  return (time) => { const t = calm ? 0 : time; n.csFlakes.setAttribute("transform", "translate(" + n1(Math.sin(t * .5) * 9) + "," + n1(90 + (t * 34) % FALL) + ")"); };
}
