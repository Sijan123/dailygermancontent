/*
 * The foyer of a small old cinema on a winter evening: glass doors with the snowy street
 * on the left, film posters, a big clock over the way into the hall (a red curtain), and on
 * the right the popcorn stand. In front, a long bar to stand at.
 *
 * Draw order: PAINT inside <defs>, ROOM, the people's backs, BAR, things and arms, GLOW.
 * People stand: neck at y 225, about x 400 and 890, facing each other with the clock between
 * them. Things stand on the bar at about y 512, x 180 to 1060; a hand rests at [70, 256]
 * and [130, 236]. `alive(nodes, calm)` returns at(t, { minutes past midnight for the clock,
 * open 0..1 the curtain, pop 0..1 how busy the popcorn is }). Ids start with "cn".
 */

const n1 = (x) => x.toFixed(1);
const colours = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + colours(l) + '</linearGradient>';
const round = (id, l, box) => '<radialGradient id="' + id + '" ' + (box || "") + '>' + colours(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

export const CLOCK = [642, 176];

export const PAINT =
  fade("cnWall", [[0, "#5f8d8c"], [.45, "#a3c4b8"], [1, "#7fa79f"]]) + fade("cnCeil", [[0, "#5b2a2e"], [1, "#8a3f3c"]]) + fade("cnNight", [[0, "#141f45"], [.65, "#37508a"], [1, "#6f7fae"]]) + fade("cnSnow", [[0, "#eef3ff"], [1, "#a9b8dc"]]) +
  fade("cnGold", [[0, "#f3d58a"], [.5, "#c9973f"], [1, "#8a6124"]]) + fade("cnGoldX", [[0, "#8a6124"], [.45, "#f3d58a"], [1, "#94692a"]], true) + fade("cnWood", [[0, "#7a4a2c"], [1, "#4b2b1a"]]) + fade("cnPanel", [[0, "#6a4029"], [1, "#4a2a1b"]]) + fade("cnFloor", [[0, "#7b2f35"], [1, "#4d1c25"]]) +
  fade("cnVelvet", [[0, "#6e1a25"], [.25, "#b8343d"], [.5, "#7f1f2a"], [.75, "#c23c43"], [1, "#6e1a25"]], true) + fade("cnHall", [[0, "#1b1020"], [1, "#3a1d2c"]]) + fade("cnTop", [[0, "#d9a566"], [.5, "#b97c43"], [1, "#96602f"]]) + fade("cnFront", [[0, "#6d2a30"], [.2, "#56202a"], [1, "#2d1119"]]) +
  fade("cnGlass", [[0, "#fff", .22], [1, "#fff", 0]]) + fade("cnBox", [[0, "#fff3c4"], [1, "#ffd883"]]) + fade("cnStand", [[0, "#c9443f"], [1, "#86282c"]]) + fade("cnSteel", [[0, "#7d8790"], [.45, "#eef2f4"], [1, "#89939b"]], true) +
  round("cnWarm", [[0, "#ffe2a0", .6], [1, "#ffcf80", 0]]) + round("cnBulb", [[0, "#fffbe6"], [.4, "#ffe08a"], [1, "#ffbf4a", 0]]) + round("cnShadow", [[0, "#1d0f12", .5], [1, "#1d0f12", 0]]) +
  round("cnGlow", [[0, "#ffe7b4", .13], [.6, "#ffd08d", .03], [1, "#160d1c", .46]], 'cx=".5" cy=".38" r=".66"') +
  '<pattern id="cnDeco" width="76" height="76" patternUnits="userSpaceOnUse"><path d="M0,76A38,38 0 0 1 76,76M13,76A25,25 0 0 1 63,76M26,76A12,12 0 0 1 50,76M-38,38A38,38 0 0 1 38,38A38,38 0 0 1 114,38" fill="none" stroke="#e8d49a" stroke-width="2.5" opacity=".2"/></pattern>' +
  '<pattern id="cnGrain" width="180" height="16" patternUnits="userSpaceOnUse"><path d="M0,5Q50,1 96,6T180,5M20,12Q80,9 150,13" fill="none" stroke="#7a4a22" stroke-width="1.6" opacity=".35"/></pattern>';

/* ---- the way in ---- */

const FALL = 360;
const flakes = (() => { const r = random(23); let o = ""; for (let i = 0; i < 46; i++) o += '<circle cx="' + n1(-70 + r() * 320) + '" cy="' + n1(r() * FALL) + '" r="' + n1(1.4 + r() * 2) + '"/>'; return '<g>' + o + '</g><g transform="translate(0,-' + FALL + ')">' + o + '</g>'; })();
const house = (x, y, w, c) => { let o = '<path d="M' + x + ",470V" + y + "H" + (x + w) + 'V470Z" fill="' + c + '"/><path d="M' + (x - 5) + "," + (y + 2) + "L" + (x + w * .5) + "," + (y - 40) + "L" + (x + w + 5) + "," + (y + 2) + 'Z" fill="url(#cnSnow)"/>'; for (let a = 0; a < 2; a++) for (let b = 0; b < 4; b++) o += '<rect x="' + (x + 12 + a * (w - 42)) + '" y="' + (y + 18 + b * 44) + '" width="18" height="24" rx="2" fill="' + ((a * 3 + b * 2 + x) % 5 < 3 ? "#ffd67e" : "#1a2347") + '"/>'; return o; };
const DOORS = '<path d="M-80,96H262V600H-80Z" fill="url(#cnNight)"/>' + house(-60, 236, 86, "#2b3866") + house(34, 206, 96, "#34406e") + house(142, 246, 104, "#283460") + '<path d="M-80,470H262V600H-80Z" fill="url(#cnSnow)"/><path d="M-80,500Q80,488 262,504" fill="none" stroke="#8c9cc8" stroke-width="5" opacity=".6"/>' +
  '<g><circle cx="196" cy="300" r="74" fill="url(#cnWarm)"/><path d="M196,520V310" stroke="#121a36" stroke-width="8"/><path d="M182,312L188,284H204L210,312Z" fill="#ffe9ae" stroke="#121a36" stroke-width="3"/></g><clipPath id="cnPane"><path d="M-80,100H262V480H-80Z"/></clipPath><g clip-path="url(#cnPane)"><g data-s="cnFlakes" fill="#fff" opacity=".9">' + flakes + '</g></g>' +
  '<path d="M-60,600L60,96H110L-10,600ZM150,600L250,180V330L190,600Z" fill="url(#cnGlass)"/><path d="M-80,86H274V602H254V106H-80Z" fill="url(#cnGoldX)"/><path d="M75,104H93V600H75Z" fill="url(#cnGoldX)"/><path d="M84,104V600" stroke="#5f431a" stroke-width="2.5"/><path d="M66,320V424M102,320V424" stroke="#f5dc9a" stroke-width="8" stroke-linecap="round"/><path d="M-80,480H254V498H-80Z" fill="url(#cnGold)"/>';

/* ---- posters: nobody real, no real film ---- */

const frame = (x, y, w, h, inside) => '<g transform="translate(' + x + "," + y + ')"><rect x="-14" y="-14" width="' + (w + 28) + '" height="' + (h + 28) + '" rx="5" fill="#2a1410" opacity=".3" transform="translate(5,7)"/><rect x="-14" y="-14" width="' + (w + 28) + '" height="' + (h + 28) + '" rx="5" fill="url(#cnGoldX)"/>' + inside + '<path d="M6,' + h + "L" + w * .5 + ",0H" + w * .72 + "L" + w * .28 + "," + h + 'Z" fill="url(#cnGlass)"/><rect width="' + w + '" height="' + h + '" fill="none" stroke="#5f431a" stroke-width="3"/></g>';
const MOONFILM = '<rect width="150" height="216" fill="#1f2f66"/><circle cx="76" cy="84" r="46" fill="#fbe8ab"/><circle cx="60" cy="70" r="8" fill="#e5cf86"/><circle cx="92" cy="104" r="6" fill="#e5cf86"/><path d="M46,82H70Q70,96 58,96T46,82ZM78,82H102Q102,96 90,96T78,82Z" fill="#1a1a2a"/><path d="M68,85H80" stroke="#1a1a2a" stroke-width="4"/><path d="M62,108Q76,120 92,106" fill="none" stroke="#1a1a2a" stroke-width="4" stroke-linecap="round"/><path d="M0,150Q40,138 76,150T150,150V216H0Z" fill="#e0a85c"/><path d="M20,150L34,122L48,150Z" fill="#d95a4c"/><text x="75" y="182" font-size="19" text-anchor="middle" fill="#3a1d2c" ' + FONT + '>DER MOND</text><text x="75" y="203" font-size="15" text-anchor="middle" fill="#3a1d2c" ' + FONT + '>MACHT URLAUB</text>';
const SHIPFILM = '<rect width="132" height="190" fill="#d9704a"/><circle cx="66" cy="70" r="36" fill="#f9d27a"/><path d="M0,112Q22,100 44,112T88,112T132,112V190H0Z" fill="#23506b"/><path d="M34,108H98L86,126H46Z" fill="#f7efdc"/><path d="M66,106V50L96,98H68M62,104V62L40,98H62" fill="#fff" stroke="#23506b" stroke-width="2"/><text x="66" y="164" font-size="17" text-anchor="middle" fill="#f7efdc" ' + FONT + '>WEIT WEG</text>';

/* ---- the popcorn stand ---- */

export const KERNEL = '<path d="M-7,2C-12,-4 -6,-10 -1,-7C2,-13 10,-9 7,-3C12,0 7,8 2,5C-2,9 -8,7 -7,2Z" fill="#fff3cd" stroke="#d9a94a" stroke-width="1.6"/><circle cx="1" cy="0" r="2" fill="#e0ab45"/>';
const heap = (cx, cy, w, h, count, seed) => { const r = random(seed); let o = ""; for (let i = 0; i < count; i++) { const u = r() * 2 - 1, v = r(); o += '<g transform="translate(' + n1(cx + u * w) + "," + n1(cy - v * h * (1 - u * u * .85)) + ") rotate(" + Math.round(r() * 360) + ')">' + KERNEL + '</g>'; } return o; };
const STAND = '<circle cx="1140" cy="270" r="210" fill="url(#cnWarm)"/><path d="M1016,404H1268V640H1016Z" fill="url(#cnStand)"/><path d="M1032,424H1130V620H1032ZM1152,424H1252V620H1152Z" fill="none" stroke="#f3d58a" stroke-width="4" opacity=".7"/><path d="M1004,392H1280V410H1004Z" fill="url(#cnGold)"/>' +
  '<rect x="1040" y="176" width="204" height="216" fill="url(#cnBox)"/><path d="M1142,176V208" stroke="#7d8790" stroke-width="7"/><path d="M1106,208H1178L1168,252H1116Z" fill="url(#cnSteel)" stroke="#5c666e" stroke-width="2"/><path d="M1102,206H1182" stroke="#5c666e" stroke-width="6" stroke-linecap="round"/><g data-s="cnPops">' + [0, 1, 2, 3, 4, 5, 6].map(() => '<g>' + KERNEL + '</g>').join("") + '</g>' +
  heap(1142, 388, 94, 84, 130, 41) + '<path d="M1052,384L1108,182H1136L1080,384Z" fill="url(#cnGlass)"/><rect x="1040" y="176" width="204" height="216" fill="none" stroke="url(#cnGoldX)" stroke-width="10"/>' +
  '<path d="M1026,176L1046,122H1238L1258,176Z" fill="#c9443f"/><path d="M1074,122L1063,176H1100L1105,122ZM1136,122V176H1172L1168,122ZM1200,122L1208,176H1244L1232,122Z" fill="#fff3dc"/><path d="M1026,176q14,18 28,0t29,0t29,0t29,0t29,0t29,0t29,0t30,0" fill="#fff3dc" stroke="#c9443f" stroke-width="3"/><rect x="1066" y="76" width="152" height="42" rx="8" fill="#5b1c25" stroke="#f3d58a" stroke-width="4"/><text x="1142" y="106" font-size="25" text-anchor="middle" fill="#ffe08a" ' + FONT + '>POPCORN</text>';

/** A striped tub on 0,0, about 118 high. `full` heaps popcorn on it. */
export const tub = (full, s = 1) => '<g transform="scale(' + s + ')"><ellipse cx="3" cy="1" rx="48" ry="8" fill="url(#cnShadow)"/>' + (full ? "" : '<ellipse cy="-108" rx="52" ry="11" fill="#8c6a50"/><path d="M-50,-106Q0,-90 50,-106Q0,-124 -50,-106Z" fill="#5f4534"/>') + (full ? heap(0, -106, 50, 44, 46, 77) : "") +
  '<path d="M-52,-108Q0,-88 52,-108L38,-6Q0,6 -38,-6Z" fill="#fff6e6"/><path d="M-52,-108Q-44,-103 -33,-101L-24,-1Q-32,-3 -38,-6ZM-12,-98Q0,-97 12,-98L9,2Q0,3 -9,2ZM33,-101Q44,-103 52,-108L38,-6Q32,-3 24,-1Z" fill="#c9443f"/><path d="M-52,-108Q0,-88 52,-108" fill="none" stroke="#a5302f" stroke-width="3"/><path d="M28,-98L20,0Q34,-3 38,-6L52,-108Q42,-101 28,-98Z" fill="#3a1212" opacity=".16"/></g>';

/* ---- the clock ---- */

/** A clock face, radius 100: hands are `key`H and `key`M, for setHands(). */
export function dial(key, tone = "#2b1a1f") {
  let marks = "";
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; marks += '<text x="' + n1(Math.sin(a) * 76) + '" y="' + n1(-Math.cos(a) * 76 + 9) + '" font-size="26" text-anchor="middle" fill="' + tone + '" ' + FONT + '>' + i + '</text>'; }
  for (let i = 0; i < 60; i++) marks += '<path d="M0,-97V' + (i % 5 ? -93 : -90) + '" transform="rotate(' + i * 6 + ')" stroke="' + tone + '" stroke-width="' + (i % 5 ? 1.4 : 3) + '"/>';
  return '<circle r="100" fill="#fffaf0"/>' + marks + '<path data-s="' + key + 'H" d="M0,12V-46" stroke="' + tone + '" stroke-width="10" stroke-linecap="round"/><path data-s="' + key + 'M" d="M0,14V-74" stroke="' + tone + '" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="#c9443f"/>';
}
export const setHands = (n, key, minutes) => { n[key + "H"].setAttribute("transform", "rotate(" + n1(minutes / 2 % 360) + ")"); n[key + "M"].setAttribute("transform", "rotate(" + n1(minutes * 6 % 360) + ")"); };

/* ---- everything behind the people ---- */

const fold = (x, w, flip) => '<g data-s="cnCurtain' + (flip ? "R" : "L") + '"><path d="M' + x + ",292H" + (x + w) + "V640H" + x + 'Z" fill="url(#cnVelvet)"/><path d="M' + (x + w * .2) + ",300V640M" + (x + w * .42) + ",300V640M" + (x + w * .66) + ",300V640M" + (x + w * .86) + ',300V640" stroke="#4d0f19" stroke-width="4" opacity=".5"/><path d="M' + x + ",612H" + (x + w) + '" stroke="#e8bd5c" stroke-width="7"/></g>';
const bulbs = (() => { let o = ""; for (let i = 0; i < 22; i++) o += '<g transform="translate(' + (-50 + i * 64) + ',44)"><circle r="19" fill="url(#cnBulb)" data-bulb="' + i % 3 + '"/><circle r="6" fill="#fffbe6"/></g>'; return o; })();
const panel = (x, w) => '<rect x="' + x + '" y="452" width="' + w + '" height="160" rx="4" fill="none" stroke="#2f1a10" stroke-width="4"/><path d="M' + (x + 4) + ",608V456H" + (x + w - 4) + '" fill="none" stroke="#a8714a" stroke-width="2.5" opacity=".7"/>';
export const ROOM = '<rect x="-80" y="-60" width="1440" height="720" fill="url(#cnWall)"/><rect x="-80" y="-60" width="1440" height="480" fill="url(#cnDeco)"/><path d="M-80,-60H1360V60H-80Z" fill="url(#cnCeil)"/><path d="M-80,60H1360V74H-80Z" fill="url(#cnGold)"/><path d="M-80,75H1360V84H-80Z" fill="#2a1a1c" opacity=".22"/>' + bulbs +
  '<path d="M262,424H1360V640H262Z" fill="url(#cnPanel)"/><path d="M262,416H1360V430H262Z" fill="url(#cnGold)"/>' + panel(284, 104) + panel(404, 104) + panel(778, 104) + panel(898, 100) +
  '<circle cx="406" cy="230" r="190" fill="url(#cnWarm)" opacity=".7"/><circle cx="886" cy="230" r="180" fill="url(#cnWarm)" opacity=".7"/>' + frame(332, 118, 150, 216, MOONFILM) + frame(818, 128, 132, 190, SHIPFILM) + DOORS +
  // the way into the hall
  '<path d="M526,640V282H758V640Z" fill="url(#cnGoldX)"/><path d="M544,640V292H740V640Z" fill="url(#cnHall)"/><g data-s="cnLight"><path d="M544,640V292H740V640Z" fill="#f2b35a" opacity=".35"/><ellipse cx="642" cy="470" rx="100" ry="180" fill="url(#cnWarm)"/></g>' + fold(544, 99, false) + fold(641, 99, true) + '<path d="M544,292H740V322Q716,340 691,322T642,322T593,322T544,322Z" fill="#a32a36"/><path d="M544,322Q568,340 593,322T642,322T691,322T740,322" fill="none" stroke="#e8bd5c" stroke-width="5"/>' +
  '<g transform="translate(' + CLOCK + ')"><circle cx="4" cy="8" r="88" fill="#241015" opacity=".3"/><circle r="88" fill="url(#cnGold)"/><circle r="79" fill="#5f431a"/><g transform="scale(.76)">' + dial("cnClock") + '</g></g>' + STAND +
  '<path d="M-80,640H1360V790H-80Z" fill="url(#cnFloor)"/>';

export const BAR = (() => {
  let tufts = ""; for (let x = 150; x < 1090; x += 94) tufts += '<path d="M' + x + ',566V760" stroke="#250c13" stroke-width="3"/><path d="M' + (x + 4) + ',566V760" stroke="#b9575c" stroke-width="2" opacity=".45"/><circle cx="' + (x + 47) + '" cy="604" r="6" fill="url(#cnGold)"/><circle cx="' + (x + 47) + '" cy="664" r="6" fill="url(#cnGold)"/>';
  return '<path d="M140,540H1100V800H140Z" fill="url(#cnFront)"/>' + tufts + '<path d="M140,538H1100V562H140Z" fill="#18080c" opacity=".5"/><path d="M150,486H1090L1130,530H110Z" fill="url(#cnTop)"/><path d="M150,486H1090L1130,530H110Z" fill="url(#cnGrain)"/><path d="M150,487H1090" stroke="#f6d6a2" stroke-width="3" opacity=".8"/><path d="M110,530H1130V542Q1130,549 1122,549H118Q110,549 110,542Z" fill="url(#cnGold)"/><path d="M110,531H1130" stroke="#fff0c4" stroke-width="2.5"/><path d="M560,488H720L760,528H520Z" fill="#fff3d6" opacity=".25"/>';
})();
export const GLOW = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#cnGlow)" style="pointer-events:none"/>';

export function alive(n, calm) {
  const pops = [...n.cnPops.children], lamps = [...n.cnFlakes.ownerSVGElement.querySelectorAll("[data-bulb]")];
  return (time, { minutes = 1215, open = 0, pop = .5 }) => {
    const t = calm ? 0 : time;
    n.cnFlakes.setAttribute("transform", "translate(" + n1(Math.sin(t * .5) * 9) + "," + n1(110 + (t * 34) % FALL) + ")");
    setHands(n, "cnClock", minutes);
    lamps.forEach((b) => b.setAttribute("opacity", n1(.62 + .38 * Math.max(0, Math.cos(t * 1.6 - b.dataset.bulb * 2.09)))));
    pops.forEach((g, i) => { const p = (t * (.7 + i * .05) + i * .37) % 1, on = pop > i / 7; g.style.display = on && !calm ? "" : "none"; g.setAttribute("transform", "translate(" + n1(1142 + (i - 3) * 22 * p) + "," + n1(212 - Math.sin(p * Math.PI) * 22 + p * p * 110) + ") rotate(" + n1(p * 400) + ")"); });
    // the curtains bunch up at their own side
    const w = 1 - open * .72; n.cnCurtainL.setAttribute("transform", "translate(544,0) scale(" + w.toFixed(3) + ",1) translate(-544,0)"); n.cnCurtainR.setAttribute("transform", "translate(740,0) scale(" + w.toFixed(3) + ",1) translate(-740,0)");
    n.cnLight.setAttribute("opacity", open.toFixed(2));
  };
}
