/*
 * A kitchen on a winter's day: a window over the snowy roofs, a fridge that opens, a worktop
 * in front, and on the right a doorway to the hall with the flat door in it and a bell above.
 *
 * Draw order: PAINT inside <defs>, ROOM, the people's backs, WORKTOP, things and arms, GLOW.
 * People stand: neck at y 225, about x 400 and 890, facing each other with the fridge between
 * them. Things stand on the worktop at about y 512, x 180 to 1060; a hand rests at
 * [70, 258] and [128, 238]. The fridge's handle is at HANDLE, its middle shelf at SHELF.
 * `alive(nodes, calm)` returns at(t, { door 0..1 the fridge, ring 0..1 the bell }). Ids start with "kt".
 */

const n1 = (x) => x.toFixed(1);
const colours = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + colours(l) + '</linearGradient>';
const round = (id, l, box) => '<radialGradient id="' + id + '" ' + (box || "") + '>' + colours(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const HANDLE = [578, 330], SHELF = 322;
const L = 555, R = 725, TOP = 118, FOOT = 640;

export const PAINT =
  fade("ktWall", [[0, "#b9c2ab"], [.5, "#d3d8c0"], [1, "#b9c0a8"]]) + fade("ktCeil", [[0, "#9d9a86"], [1, "#cfcbb2"]]) + fade("ktSky", [[0, "#9db7cf"], [.7, "#dfe3e2"], [1, "#f6e6c8"]]) + fade("ktSnow", [[0, "#fbfbfb"], [1, "#b9c6d8"]]) +
  fade("ktFrame", [[0, "#cfc6b4"], [.5, "#f7f2e7"], [1, "#c9bfac"]], true) + fade("ktGlass", [[0, "#fff", .25], [1, "#fff", 0]]) + fade("ktTile", [[0, "#f3ecda"], [1, "#d9cfb6"]]) +
  fade("ktUnit", [[0, "#5f8087"], [1, "#38555e"]]) + fade("ktUnitLit", [[0, "#7c9da2"], [1, "#4c6d75"]]) + fade("ktStone", [[0, "#efe7d6"], [1, "#b8ab93"]]) + fade("ktWood", [[0, "#c9955e"], [.5, "#b07b47"], [1, "#875a32"]]) + fade("ktFront", [[0, "#4d6f77"], [.2, "#3d5c65"], [1, "#1f343c"]]) +
  fade("ktFridge", [[0, "#8f2f2f"], [.3, "#c6503f"], [.62, "#dd6b54"], [1, "#a53c35"]], true) + fade("ktInside", [[0, "#ffffff"], [.5, "#eef6f7"], [1, "#c6d8dd"]]) + fade("ktDoorIn", [[0, "#dfe9ea"], [1, "#aebfc4"]], true) + fade("ktSteel", [[0, "#7d8790"], [.45, "#eef2f4"], [1, "#89939b"]], true) +
  fade("ktHall", [[0, "#c8a878"], [1, "#a98353"]]) + fade("ktFlat", [[0, "#5e3d27"], [.5, "#8a5f3d"], [1, "#5a3a25"]], true) + fade("ktShade", [[0, "#e9a23c"], [1, "#fbd98a"]]) + fade("ktPot", [[0, "#8f4a2c"], [.5, "#d07b4e"], [1, "#8f4a2c"]], true) + fade("ktMust", [[0, "#a97a17"], [.45, "#f0c23c"], [1, "#a8760f"]], true) +
  round("ktWarm", [[0, "#ffe2a0", .55], [1, "#ffcf80", 0]]) + round("ktShadow", [[0, "#1d120a", .5], [1, "#1d120a", 0]]) + round("ktCold", [[0, "#f4fdff", .9], [1, "#dff4fb", 0]]) +
  round("ktGlow", [[0, "#ffe7b4", .14], [.6, "#ffd08d", .04], [1, "#111827", .42]], 'cx=".5" cy=".38" r=".66"') +
  '<pattern id="ktTiles" width="58" height="44" patternUnits="userSpaceOnUse"><path d="M0,43H58M57,0V44" stroke="#a89c80" stroke-width="2" opacity=".55"/><path d="M3,2H54" stroke="#fff" stroke-width="2" opacity=".6"/></pattern>' +
  '<pattern id="ktSpeck" width="34" height="13" patternUnits="userSpaceOnUse"><path d="M4,4h2M17,9h3M27,3h2M11,11h2" stroke="#7e705a" stroke-width="1.5" opacity=".45"/></pattern><pattern id="ktStripe" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M19,0V38" stroke="#8d987c" stroke-width="7" opacity=".16"/></pattern>';

/* ---- the window ---- */

const roof = (x, y, w, h, wall) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + wall + '"/><path d="M' + (x - 8) + "," + y + "L" + (x + w * .3) + "," + (y - 42) + "H" + (x + w * .7) + "L" + (x + w + 8) + "," + y + 'Z" fill="url(#ktSnow)"/>' + [.2, .6].map((a) => '<rect x="' + (x + w * a) + '" y="' + (y + 16) + '" width="' + w * .18 + '" height="24" fill="#5b6a78"/><path d="M' + (x + w * a) + "," + (y + 42) + "h" + w * .18 + '" stroke="#fff" stroke-width="3"/>').join("");
const FALL = 300;
const flakes = (seed, count, size) => { const r = random(seed); let o = ""; for (let i = 0; i < count; i++) o += '<circle cx="' + n1(90 + r() * 240) + '" cy="' + n1(r() * FALL) + '" r="' + n1(size * (.6 + r() * .7)) + '"/>'; return '<g>' + o + '</g><g transform="translate(0,' + -FALL + ')">' + o + '</g>'; };
const WINDOW = '<clipPath id="ktPane"><rect x="86" y="88" width="250" height="262"/></clipPath><g clip-path="url(#ktPane)"><rect x="80" y="80" width="260" height="280" fill="url(#ktSky)"/>' + roof(96, 250, 74, 110, "#b98d72") + roof(182, 270, 86, 100, "#c9b48e") + roof(276, 246, 74, 110, "#a3786a") + '<path d="M150,214V176H164V222M300,206V172H312V206" fill="#8a6457"/><path d="M147,177h20M297,173h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g data-s="ktFlakes" fill="#fff" opacity=".9">' + flakes(19, 44, 2.2) + '</g><path d="M100,350L190,88H236L146,350ZM262,350L336,130V210L290,350Z" fill="url(#ktGlass)"/></g>' +
  '<rect x="86" y="88" width="250" height="262" fill="none" stroke="url(#ktFrame)" stroke-width="16"/><path d="M211,92V346" stroke="#f1ebde" stroke-width="11"/><path d="M217,98V342" stroke="#b9ae99" stroke-width="2"/><path d="M66,352H356L364,368H58Z" fill="#f6f0e2"/><path d="M58,368H364V375H58Z" fill="#a49780"/>' +
  // herbs on the sill, a short curtain
  '<g transform="translate(116,352)"><path d="M-18,-26H18L13,0H-13Z" fill="url(#ktPot)"/><path d="M0,-26Q-26,-44 -20,-66M0,-26Q-4,-56 6,-76M2,-26Q24,-40 26,-62" fill="none" stroke="#4c7a4a" stroke-width="4"/><g fill="#6b9a57"><circle cx="-20" cy="-66" r="9"/><circle cx="6" cy="-76" r="10"/><circle cx="26" cy="-62" r="9"/><circle cx="-10" cy="-50" r="8"/><circle cx="16" cy="-46" r="8"/></g></g>' +
  '<path d="M60,66H362V128Q340,140 318,128T274,128T230,128T186,128T142,128T98,128Q78,140 60,128Z" fill="#c4553f"/><path d="M60,110Q78,122 98,110T142,110T186,110T230,110T274,110T318,110Q340,122 362,110" fill="none" stroke="#f3e2b8" stroke-width="5"/><path d="M104,68V126M150,68V126M196,68V126M242,68V126M288,68V126M330,68V126" stroke="#7d2c25" stroke-width="3" opacity=".5"/><path d="M50,66H372" stroke="#6b4a2c" stroke-width="8" stroke-linecap="round"/>';

/* ---- the fridge ---- */

export const LEMON = '<ellipse cx="2" cy="2" rx="26" ry="5" fill="#8fa6ad" opacity=".5"/><path d="M-24,-22C-26,-4 -12,2 2,2C16,2 28,-6 24,-22Z" fill="#e3b81f"/><ellipse cy="-22" rx="25" ry="11" fill="#fbeea0" stroke="#d5a81a" stroke-width="3"/><path d="M0,-30V-14M-18,-24L18,-20M-16,-18L16,-26" stroke="#e6c94e" stroke-width="2.500"/>';
/** A big jar of mustard, 78 high, standing on 0,0. */
export const MUSTARD = '<ellipse cx="3" cy="1" rx="38" ry="6" fill="#1d120a" opacity=".28"/><path d="M-31,-60Q-34,-54 -34,-46V-8Q-34,0 -26,0H26Q34,0 34,-8V-46Q34,-54 31,-60Z" fill="url(#ktMust)" stroke="#7d560c" stroke-width="2"/><path d="M-31,-78H31V-60H-31Z" fill="#c8403d"/><path d="M-31,-66H31" stroke="#7f2224" stroke-width="3"/><path d="M-24,-77V-61M-8,-77V-61M8,-77V-61M24,-77V-61" stroke="#e88273" stroke-width="2" opacity=".7"/><path d="M-34,-46H34V-14H-34Z" fill="#fffaf0"/><path d="M-34,-44H34M-34,-16H34" stroke="#2f5d8a" stroke-width="2.500"/><text y="-22" font-size="22" font-weight="700" text-anchor="middle" fill="#7a3b1c" font-family="IBM Plex Sans,sans-serif">SENF</text><path d="M-27,-56V-6" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>';
const FRIDGE = '<path d="M' + (L - 16) + "," + FOOT + "V" + (TOP + 8) + "Q" + (L - 12) + "," + (TOP - 12) + " " + (L + 8) + "," + (TOP - 12) + "H" + (R - 6) + "Q" + (R + 14) + "," + (TOP - 12) + " " + (R + 14) + "," + (TOP + 8) + "V" + FOOT + 'Z" fill="#7a2928"/><path d="M' + (L + 2) + "," + (TOP - 4) + "H" + R + '" stroke="#f0937c" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
  '<g data-s="ktInside"><rect x="' + L + '" y="' + TOP + '" width="' + (R - L) + '" height="' + (FOOT - TOP) + '" rx="10" fill="url(#ktInside)"/><path d="M' + (L + 14) + "," + (TOP + 14) + "V" + FOOT + "M" + (R - 14) + "," + (TOP + 14) + "V" + FOOT + '" stroke="#b9ccd2" stroke-width="3"/><rect x="' + (L + 52) + '" y="' + (TOP + 10) + '" width="66" height="16" rx="8" fill="#fffbe2"/><ellipse cx="640" cy="' + (TOP + 90) + '" rx="120" ry="130" fill="url(#ktCold)"/>' +
  [228, SHELF, 416].map((y) => '<path d="M' + (L + 6) + "," + y + "H" + (R - 6) + "V" + (y + 9) + "H" + (L + 6) + 'Z" fill="#cfe3e9" stroke="#8fabb4" stroke-width="2"/><path d="M' + (L + 8) + "," + (y + 1) + "H" + (R - 8) + '" stroke="#fff" stroke-width="2"/>').join("") + '<path d="M' + (L + 12) + ",436H" + (R - 12) + "V540H" + (L + 12) + 'Z" fill="#dcebef" stroke="#9db5bd" stroke-width="2"/><path d="M610,450h60" stroke="#9db5bd" stroke-width="6" stroke-linecap="round"/><g transform="translate(602,' + SHELF + ')">' + LEMON + '</g></g>' +
  '<g data-s="ktDoor"><path data-s="ktLeaf" stroke="#6d2222" stroke-width="3" stroke-linejoin="round"/><g data-s="ktFace"><path d="M' + (L + 14) + "," + (TOP + 14) + "V" + FOOT + '" stroke="#f6a48c" stroke-width="5" opacity=".5"/>' +
    '<rect x="616" y="168" width="80" height="58" rx="3" fill="#fffaf0" transform="rotate(-4 656 197)"/><path d="M626,186h50M627,198h56M628,210h34" stroke="#8fa0b0" stroke-width="4" transform="rotate(-4 656 197)"/><circle cx="656" cy="172" r="7" fill="#2f5d8a"/><rect x="640" y="262" width="56" height="66" rx="3" fill="#fffdf8" transform="rotate(5 668 295)"/><rect x="646" y="268" width="44" height="42" fill="#9dc3d8" transform="rotate(5 668 295)"/><path d="M648,308L664,284L676,298L682,290L690,308Z" fill="#5f8a63" transform="rotate(5 668 295)"/><circle cx="670" cy="264" r="7" fill="#f0c23c"/><path d="M622,360l5,11l12,1l-9,8l3,12l-11,-6l-11,6l3,-12l-9,-8l12,-1Z" fill="#f6cf57" stroke="#a9791c" stroke-width="2"/></g>' +
    '<g data-s="ktPockets" fill="#f7fbfc" stroke="#8fa6ad" stroke-width="2"><path d="M4,0H46V26H4ZM4,96H46V122H4ZM4,204H46V232H4Z"/></g><path data-s="ktHandle" d="M0,-52V52" stroke="url(#ktSteel)" stroke-width="13" stroke-linecap="round"/><path data-s="ktHandle2" d="M0,-52V52" stroke="#dfe5e8" stroke-width="10" stroke-linecap="round"/></g>';

/* ---- the rest of the room ---- */

const unit = (x, w) => '<rect x="' + x + '" y="418" width="' + w + '" height="230" fill="url(#ktUnit)"/><rect x="' + (x + 9) + '" y="430" width="' + (w - 18) + '" height="200" rx="4" fill="url(#ktUnitLit)" stroke="#2f4850" stroke-width="2.500"/><path d="M' + (x + w / 2 - 20) + ',446h40" stroke="#e8d6a4" stroke-width="7" stroke-linecap="round"/>';
const mug = (x, y, c) => '<path d="M' + (x - 15) + "," + (y - 30) + "H" + (x + 15) + "V" + (y - 6) + "Q" + (x + 15) + "," + y + " " + (x + 8) + "," + y + "H" + (x - 8) + "Q" + (x - 15) + "," + y + " " + (x - 15) + "," + (y - 6) + 'Z" fill="' + c + '"/><path d="M' + (x + 15) + "," + (y - 24) + "q15,2 0,16" + '" fill="none" stroke="' + c + '" stroke-width="5"/><path d="M' + (x - 9) + "," + (y - 26) + 'v18" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>';
const jar = (x, y, h, c) => '<rect x="' + (x - 17) + '" y="' + (y - h) + '" width="34" height="' + h + '" rx="6" fill="' + c + '"/><rect x="' + (x - 17) + '" y="' + (y - h) + '" width="34" height="' + h + '" rx="6" fill="#fff" opacity=".22"/><rect x="' + (x - 19) + '" y="' + (y - h - 9) + '" width="38" height="12" rx="4" fill="#8a5f3d"/><path d="M' + (x - 10) + "," + (y - h + 7) + "V" + (y - 7) + '" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>';
const shelf = (y) => '<path d="M768,' + (y + 12) + "H1032V" + (y + 20) + 'H768Z" fill="#2a1a10" opacity=".22"/><path d="M764,' + y + "H1036V" + (y + 13) + 'H764Z" fill="url(#ktWood)"/><path d="M764,' + (y + 1) + 'H1036" stroke="#ecc48e" stroke-width="2"/><path d="M790,' + (y + 13) + "v16M1010," + (y + 13) + 'v16" stroke="#4d3b2a" stroke-width="6"/>';
const HALL = '<path d="M1066,640V112H1262V640Z" fill="url(#ktHall)"/><path d="M1066,112H1262V150L1066,140Z" fill="#7e5f38" opacity=".35"/><ellipse cx="1164" cy="260" rx="120" ry="170" fill="url(#ktWarm)"/><path d="M1096,640V176H1234V640Z" fill="#4b301d"/><path d="M1104,640V184H1226V640Z" fill="url(#ktFlat)"/><path d="M1120,206H1210V336H1120ZM1120,362H1210V560H1120Z" fill="none" stroke="#3f2818" stroke-width="5" opacity=".7"/><path d="M1123,334V209H1208" fill="none" stroke="#c79763" stroke-width="2.500" opacity=".7"/><circle cx="1165" cy="270" r="9" fill="#d9ab59" stroke="#6b4a1c" stroke-width="3"/><circle cx="1165" cy="270" r="3.500" fill="#1d120a"/><path d="M1114,398v34M1114,410h24" stroke="#e2c072" stroke-width="8" stroke-linecap="round"/>' +

  '<path d="M1050,640V96H1278V640H1258V116H1070V640Z" fill="url(#ktFrame)"/><path d="M1070,640V116H1258V640" fill="none" stroke="#9f927a" stroke-width="3"/>' +
  '<g data-s="ktBell" transform="translate(1164,66)"><rect x="-34" y="-20" width="68" height="40" rx="8" fill="#fbf6ea" stroke="#a49780" stroke-width="3"/><path d="M-20,-7h40M-20,1h40M-20,9h40" stroke="#a49780" stroke-width="3" stroke-linecap="round"/></g><g data-s="ktRing" fill="none" stroke="#e0733c" stroke-width="6" stroke-linecap="round"><path d="M1116,46q-12,18 0,38M1098,36q-18,28 0,58M1212,46q12,18 0,38M1230,36q18,28 0,58"/></g>';

export const ROOM = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#ktWall)"/><rect x="-80" y="-60" width="1440" height="480" fill="url(#ktStripe)"/><path d="M-80,-60H1360V22H-80Z" fill="url(#ktCeil)"/><path d="M-80,23H1360" stroke="#8f8b70" stroke-width="3"/><path d="M-80,28H1360" stroke="#fffbe6" stroke-width="3" opacity=".5"/>' +
  '<rect x="-80" y="376" width="620" height="44" fill="url(#ktTile)"/><rect x="740" y="272" width="312" height="136" fill="url(#ktTile)"/><rect x="740" y="272" width="312" height="136" fill="url(#ktTiles)"/><path d="M740,272H1052" stroke="#fffaf0" stroke-width="4"/>' + WINDOW +
  shelf(150) + shelf(248) + mug(796, 150, "#c4553f") + mug(842, 150, "#e9d9b0") + mug(888, 150, "#4f7a86") + '<g transform="translate(972,150)"><path d="M-40,-8Q-40,0 -30,0H30Q40,0 40,-8L44,-28H-44Z" fill="#fbf5e8"/><path d="M-43,-22H43" stroke="#2f5d8a" stroke-width="4"/><path d="M-36,-34H36L40,-28H-40Z" fill="#e4dac5"/></g>' + jar(798, 248, 48, "#d9b36c") + jar(842, 248, 38, "#8a5436") + jar(886, 248, 52, "#e9dcc0") + jar(930, 248, 34, "#a3543c") + '<g transform="translate(994,248)"><path d="M-20,-30H20L15,0H-15Z" fill="url(#ktPot)"/><path d="M0,-30C-12,-44 -14,-62 0,-72C14,-62 12,-44 0,-30Z" fill="#5f8f5a"/><path d="M-8,-38l-5,-3M8,-40l5,-4M-9,-52l-5,-2M9,-54l5,-3M0,-46v-6" stroke="#dfe9c8" stroke-width="2.500"/></g>' +
  // back counter and what stands on it
  unit(-80, 150) + unit(70, 156) + unit(226, 156) + unit(382, 158) + unit(740, 156) + unit(896, 156) + '<path d="M-80,404H540V424H-80ZM740,404H1052V424H740Z" fill="url(#ktStone)"/><path d="M-80,405H540M740,405H1052" stroke="#fff" stroke-width="3" opacity=".7"/>' +
  '<g transform="translate(1000,404)"><path d="M-34,0L-28,-60Q0,-78 28,-60L34,0Z" fill="url(#ktSteel)"/><path d="M-20,-66Q0,-104 22,-66" fill="none" stroke="#2b3036" stroke-width="7" stroke-linecap="round"/><path d="M-30,-44L-52,-58L-46,-34Z" fill="#8f999f"/><circle cy="-72" r="5" fill="#2b3036"/></g><g transform="translate(796,404)"><rect x="-38" y="-52" width="76" height="52" rx="11" fill="#e4c66a"/><rect x="-26" y="-56" width="52" height="8" rx="3" fill="#4d3b2a"/><path d="M-28,-40V-10" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><path d="M38,-34h9v14" stroke="#4d3b2a" stroke-width="6" fill="none" stroke-linecap="round"/></g><g transform="translate(430,404)"><path d="M-22,-46H22L18,0H-18Z" fill="#f2ead6"/><path d="M-21,-36H21" stroke="#c4553f" stroke-width="4"/><path d="M-8,-46L-20,-96M2,-46V-104M10,-46L24,-90" stroke="#a9713f" stroke-width="6" stroke-linecap="round"/><ellipse cx="-22" cy="-102" rx="9" ry="14" fill="#c08a52" transform="rotate(-14 -22 -102)"/><path d="M18,-86L34,-108L38,-88Z" fill="#8d949c"/></g>' +
  FRIDGE + HALL +
  // floor, and the lamp over the worktop
  '<path d="M-80,640H1360V790H-80Z" fill="#8a6a4a"/><circle cx="640" cy="60" r="250" fill="url(#ktWarm)"/><path d="M640,-60V6" stroke="#3a3028" stroke-width="5"/><path d="M572,52Q580,6 640,4Q700,6 708,52Z" fill="url(#ktShade)" stroke="#a9691c" stroke-width="2"/><ellipse cx="640" cy="52" rx="68" ry="9" fill="#fff6d2"/>';

export const WORKTOP = (() => {
  let doors = ""; for (let x = 160; x < 1080; x += 184) doors += '<rect x="' + x + '" y="570" width="168" height="190" rx="5" fill="none" stroke="#182a31" stroke-width="3"/><path d="M' + (x + 3) + ",756V573H" + (x + 165) + '" fill="none" stroke="#86a7ac" stroke-width="2" opacity=".55"/><path d="M' + (x + 62) + ',592h44" stroke="#e8d6a4" stroke-width="7" stroke-linecap="round"/>';
  return '<path d="M140,540H1100V800H140Z" fill="url(#ktFront)"/>' + doors + '<path d="M140,538H1100V560H140Z" fill="#0f1c22" opacity=".45"/><path d="M150,486H1090L1130,530H110Z" fill="url(#ktStone)"/><path d="M150,486H1090L1130,530H110Z" fill="url(#ktSpeck)"/><path d="M150,487H1090" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M110,530H1130V541Q1130,548 1122,548H118Q110,548 110,541Z" fill="#a39781"/><path d="M110,531H1130" stroke="#fffaf0" stroke-width="3"/><path d="M560,488H720L760,528H520Z" fill="#fff3d6" opacity=".28"/>';
})();
export const GLOW = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#ktGlow)" style="pointer-events:none"/>';

export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  return (time, { door = 0, ring = 0 }) => {
    const t = calm ? 0 : time;
    n.ktFlakes.setAttribute("transform", "translate(" + n1(Math.sin(t * .6) * 8) + "," + n1(80 + (t * 30) % FALL) + ")");
    /* The door swings towards us round its right edge: past a right angle we see its inside. */
    const a = door * 108 * Math.PI / 180, x = R - (R - L) * Math.cos(a), out = Math.sin(a) * 26, seen = Math.cos(a) > .02;
    show("ktInside", door > .01);
    n.ktLeaf.setAttribute("d", "M" + R + "," + TOP + "L" + n1(x) + "," + n1(TOP - out) + "V" + n1(FOOT + out) + "L" + R + "," + FOOT + "Z");
    n.ktLeaf.setAttribute("fill", seen ? "url(#ktFridge)" : "url(#ktDoorIn)");
    show("ktFace", seen && Math.cos(a) > .15); n.ktFace.setAttribute("transform", "translate(" + R + ",0) scale(" + Math.cos(a).toFixed(3) + ",1) translate(" + -R + ",0)");
    show("ktPockets", !seen); n.ktPockets.setAttribute("transform", "translate(" + R + ",200) scale(" + n1((x - R) / 50 * 10) / 10 + ",1)");
    const hx = R - (R - HANDLE[0]) * Math.cos(a) - Math.sin(a) * 8;
    ["ktHandle", "ktHandle2"].forEach((k) => { show(k, seen); n[k].setAttribute("transform", "translate(" + n1(hx + (k === "ktHandle2" ? -1 : 2)) + "," + HANDLE[1] + ")"); });
    const shake = ring > .02 ? Math.sin(t * 60) * 4 * ring : 0; n.ktBell.setAttribute("transform", "translate(1164,66) rotate(" + n1(shake) + ")"); show("ktRing", ring > .05); n.ktRing.setAttribute("opacity", Math.min(1, ring).toFixed(2));
    return [hx, HANDLE[1]];
  };
}
