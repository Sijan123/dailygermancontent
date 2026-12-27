/*
 * A tall house cut open: five flats above each other, a flat roof with a skylight, the
 * garden and sky around it, and (far to the right, at LANDING) the landing outside the top flat.
 *
 * The picture is higher than the screen: move the camera. Floor k (0 to 4) has its boards
 * at floorY(k), its ceiling 420 above them, its walls at x 100 and 1180; people stand on
 * the boards. The roof is at ROOFY. A tree may go straight up at x TREE through every floor.
 *
 * PAINT goes in <defs>, then HOUSE, FRONTS (the cut edges of the floors), HOLES, the
 * tree and the people; then LANDING, whoever is at the door, and LEAF. Ids start with "th".
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

export const TREE = 640, STEP = 480;
export const floorY = (k) => 660 - k * STEP;
export const ROOFY = floorY(4) - STEP;
export const LANDX = 4000;                       // the landing's own left edge

const WALLS = [["#8fc0b4", "#bfe0d0"], ["#a8805c", "#cda67c"], ["#eab84e", "#f8dc8c"], ["#5f7fb4", "#93b1da"], ["#a8718a", "#d3a3b4"]];
export const PAINT = WALLS.map(([a, b], i) => fade("thWall" + i, [[0, a], [1, b]])).join("") +
  fade("thSky", [[0, "#7fbfe6"], [.7, "#d3ecf4"], [1, "#fbeccb"]]) + fade("thWinter", [[0, "#93a9c8"], [1, "#e6ebf2"]]) + fade("thAutumn", [[0, "#6fb0d8"], [.7, "#f0dcb4"], [1, "#f7c98c"]]) +
  fade("thGrass", [[0, "#8dba5e"], [1, "#4f7f3c"]]) + fade("thBoard", [[0, "#c08a52"], [1, "#7d5230"]]) + fade("thBrick", [[0, "#c9694c"], [1, "#a04a38"]], true) + fade("thGlass", [[0, "#cfeaf6"], [1, "#fff6dc"]]) + fade("thWood", [[0, "#a9713f"], [1, "#754521"]]) + fade("thDoor", [[0, "#3f6f6a"], [1, "#2a4f4e"]]) + fade("thPot", [[0, "#a04f2e"], [.45, "#df8a5a"], [1, "#96482a"]], true) + fade("thCloth", [[0, "#7f3f5c"], [.5, "#a85c7c"], [1, "#7f3f5c"]], true) + fade("thLand", [[0, "#8f9a86"], [1, "#c3c9ae"]]) + fade("thBeam", [[0, "#fff3b8", .75], [1, "#fff3b8", 0]]) +
  round("thLamp", [[0, "#ffeab0", .75], [1, "#ffd77e", 0]]) + round("thSun", [[0, "#fffbe0"], [.3, "#ffe68a"], [.36, "#ffe68a", .5], [1, "#ffe68a", 0]]) + round("thShade", [[0, "#1d120a", .4], [1, "#1d120a", 0]]) +
  '<pattern id="thDots" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="5" fill="#fff" opacity=".28"/><circle cx="45" cy="45" r="5" fill="#fff" opacity=".28"/></pattern><pattern id="thLines" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22,0V44" stroke="#5f3f28" stroke-width="10" opacity=".16"/></pattern><pattern id="thCheck" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M0,28L28,0L56,28L28,56Z" fill="#fff" opacity=".14"/></pattern><pattern id="thRose" width="80" height="70" patternUnits="userSpaceOnUse"><g fill="#fff" opacity=".22"><circle cx="20" cy="20" r="6"/><circle cx="29" cy="16" r="6"/><circle cx="27" cy="26" r="6"/><circle cx="60" cy="54" r="6"/><circle cx="69" cy="50" r="6"/><circle cx="67" cy="60" r="6"/></g></pattern>' +
  '<pattern id="thBricks" width="40" height="30" patternUnits="userSpaceOnUse"><path d="M0,1H40M0,16H40M10,1V16M30,16V30" stroke="#7a3428" stroke-width="2.5" opacity=".45"/></pattern>';

/* ---- furniture; everything stands on 0,0 or hangs from it ---- */

const win = (x, y, w, h, curtain) => '<g transform="translate(' + x + "," + y + ')"><rect width="' + w + '" height="' + h + '" fill="url(#thGlass)"/><path d="M' + w * .15 + "," + h + "L" + w * .5 + ",0H" + w * .75 + "L" + w * .4 + "," + h + 'Z" fill="#fff" opacity=".4"/><path d="M' + w / 2 + ",0V" + h + "M0," + h * .45 + "H" + w + '" stroke="#fffaf0" stroke-width="8"/><rect width="' + w + '" height="' + h + '" fill="none" stroke="#fffaf0" stroke-width="13"/><path d="M-14,' + (h + 6) + "H" + (w + 14) + 'v12H-14Z" fill="#f3ead6"/>' + (curtain ? '<path d="M-20,-16H' + (w * .26) + "Q" + w * .24 + "," + h * .6 + " -10," + (h + 4) + "H-26ZM" + (w + 20) + ",-16H" + w * .74 + "Q" + w * .76 + "," + h * .6 + " " + (w + 10) + "," + (h + 4) + "H" + (w + 26) + 'Z" fill="' + curtain + '"/><path d="M-30,-18H' + (w + 30) + '" stroke="#7d5230" stroke-width="8" stroke-linecap="round"/>' : "") + '</g>';
const picture = (x, y, w, h, c, art, r = 0) => '<g transform="translate(' + x + "," + y + ") rotate(" + r + ')"><rect width="' + w + '" height="' + h + '" fill="' + c + '" stroke="#7d5230" stroke-width="9"/>' + art + '</g>';
const lampOver = (x, tone) => '<g transform="translate(' + x + ',-420)"><circle cy="96" r="190" fill="url(#thLamp)"/><path d="M0,0V56" stroke="#4d3b2a" stroke-width="5"/><path d="M-42,90Q-34,54 0,54T42,90Z" fill="' + tone + '"/><ellipse cy="90" rx="42" ry="6" fill="#fff6d2"/></g>';
const doorway = (x) => '<g transform="translate(' + x + ',0)"><path d="M-8,0V-266H112V0Z" fill="#f3ead6"/><path d="M4,0V-254H100V0Z" fill="url(#thWood)"/><path d="M18,-236H86V-140H18ZM18,-120H86V-22H18Z" fill="none" stroke="#5b3a20" stroke-width="4" opacity=".6"/><circle cx="86" cy="-122" r="6" fill="#f0cf74"/></g>';

const FLAT = [
  // Mika: bed, shelf with toys
  win(210, -330, 150, 170, "#e8795a") + '<g transform="translate(130,0)"><path d="M0,-86V0M250,-60V0" stroke="#7d5230" stroke-width="14"/><path d="M-6,-124Q-6,-134 6,-134H14V-20H-6Z" fill="#a9713f"/><path d="M8,-66H252V-26H8Z" fill="#4f8fc0"/><path d="M8,-66Q60,-92 120,-72T252,-66V-44H8Z" fill="#79b4dd"/><path d="M14,-94Q40,-104 70,-92L66,-66H14Z" fill="#fff"/><g fill="#ffd95e"><path d="M120,-46l4,8l9,1l-7,6l2,9l-8,-5l-8,5l2,-9l-7,-6l9,-1ZM200,-52l4,8l9,1l-7,6l2,9l-8,-5l-8,5l2,-9l-7,-6l9,-1Z"/></g></g>' + '<g transform="translate(810,-250)"><path d="M0,0H190V12H0Z" fill="#a9713f"/><path d="M14,0V-46H34V0M38,0V-54H54V0M60,0L72,-48L88,-44L76,0" fill="#e8795a"/><circle cx="118" cy="-20" r="20" fill="#f0c23c"/><path d="M99,-24Q118,-8 137,-24" stroke="#c4553f" stroke-width="5" fill="none"/><path d="M150,0V-26H180V0ZM156,-26V-42H174V-26Z" fill="#4f8fc0"/></g>' + doorway(1040) + lampOver(470, "#e8795a"),
  // Herr Brummer: armchair, tall clock, hooks without a hat
  win(170, -330, 130, 170, "#6f4a34") + '<g transform="translate(180,0)"><path d="M10,-20V0M150,-20V0" stroke="#4d3320" stroke-width="12"/><path d="M0,-170Q-4,-196 26,-196H84Q110,-196 108,-170L112,-80H160Q172,-80 172,-66V-20H-10V-70Q-10,-84 0,-90Z" fill="#6b7a4a"/><path d="M-10,-70Q-10,-84 4,-84Q22,-84 22,-66V-50H150V-66Q150,-82 162,-80Q172,-80 172,-66V-20H-10Z" fill="#8a9a5f"/></g>' + '<g transform="translate(960,0)"><path d="M-44,0V-30H44V0ZM-36,-30V-300H36V-30Z" fill="url(#thWood)"/><path d="M-48,-300Q0,-350 48,-300Z" fill="#754521"/><circle cy="-254" r="29" fill="#fffaf0" stroke="#d9ab59" stroke-width="5"/><path d="M0,-254V-274M0,-254L13,-247" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round"/><path d="M-22,-206H22V-54H-22Z" fill="#3a2418"/><g data-s="thPendulum"><path d="M0,-206V-100" stroke="#d9ab59" stroke-width="4"/><circle cy="-94" r="13" fill="#f0cf74"/></g></g>' + picture(330, -300, 100, 80, "#d8c49a", '<path d="M6,74L36,34L56,58L70,42L94,74Z" fill="#7a8a5a"/>', 4) + doorway(1040) + lampOver(470, "#6b7a4a"),
  // Frau Sommer: washing machine, basket, line
  win(180, -330, 160, 170, "#fffaf0") + '<g transform="translate(960,0)"><rect x="-66" y="-140" width="132" height="140" rx="8" fill="#fbfbf6" stroke="#b7bcb8" stroke-width="4"/><path d="M-66,-112H66" stroke="#b7bcb8" stroke-width="3"/><circle cx="44" cy="-126" r="6" fill="#c4553f"/><path d="M-50,-126h50" stroke="#8fb0c0" stroke-width="7" stroke-linecap="round"/><circle cy="-56" r="42" fill="#9fb4bc"/><circle cy="-56" r="33" fill="#4a7f9c"/><g data-s="thDrum"><path d="M-26,-6Q-10,-30 14,-22Q30,-6 16,4Q-6,-6 -26,-6Z" fill="#e8795a"/><path d="M22,14Q4,30 -16,22Q-20,8 0,10Z" fill="#ffd95e"/></g><path d="M-20,-76Q-8,-84 4,-82" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/></g>' + '<g transform="translate(240,0)"><path d="M-70,-70H70L56,0H-56Z" fill="#c99a5f"/><path d="M-66,-48H66M-62,-26H62M-30,-70L-24,0M0,-70V0M30,-70L24,0" stroke="#8f6432" stroke-width="4"/><path d="M-66,-72Q-50,-104 -20,-92T30,-98T66,-72Z" fill="#fff"/><path d="M-10,-92Q10,-112 36,-96L46,-72H-6Z" fill="#79b4dd"/></g>' + doorway(1040) + lampOver(470, "#e8795a"),
  // Herr Klang: notes on the wall, gramophone, music stand
  win(170, -330, 140, 170, "#2f4a7a") + picture(330, -320, 104, 134, "#fff3d6", '<path d="M34,96V34L74,24V86" fill="none" stroke="#2f3f6a" stroke-width="7"/><ellipse cx="25" cy="98" rx="13" ry="9" fill="#2f3f6a"/><ellipse cx="65" cy="88" rx="13" ry="9" fill="#2f3f6a"/>') + '<g transform="translate(230,0)"><path d="M-70,-96H70V0H54V-80H-54V0H-70Z" fill="url(#thWood)"/><rect x="-44" y="-124" width="88" height="28" rx="4" fill="#7d3f2c"/><path d="M-30,-126H36" stroke="#1d1d28" stroke-width="7" stroke-linecap="round"/><path d="M24,-124Q50,-150 34,-170" stroke="#d9ab59" stroke-width="8" fill="none"/><path d="M34,-166Q0,-176 -44,-220Q10,-250 62,-216Q56,-184 34,-166Z" fill="#e8bd5c" stroke="#9a6f24" stroke-width="3"/></g>' + '<g transform="translate(985,0)"><path d="M-26,0L0,-40L26,0M0,-40V-160" stroke="#2b3346" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-48,-216L40,-222L46,-164L-42,-156Z" fill="#fffaf0" stroke="#2b3346" stroke-width="4"/><path d="M-36,-200L32,-205M-34,-188L34,-193M-32,-176L36,-181" stroke="#2b3346" stroke-width="3"/></g>' + doorway(1040) + lampOver(470, "#e8bd5c"),
  // Frau Adler: closed curtains, a round table, old photographs
  '<g data-s="thClosed"><path d="M160,-352H360V-130H160Z" fill="url(#thCloth)"/><path d="M196,-350V-132M232,-350V-132M260,-350V-132M292,-350V-132M328,-350V-132" stroke="#5f2c44" stroke-width="4" opacity=".6"/><path d="M146,-354H374" stroke="#7d5230" stroke-width="9" stroke-linecap="round"/></g><g data-s="thOpened">' + win(180, -330, 160, 180, "#a85c7c") + '</g>' + picture(810, -330, 74, 92, "#f3e2c4", '<circle cx="37" cy="38" r="17" fill="#c99a78"/><path d="M12,88Q14,58 37,58T62,88Z" fill="#7a6a8a"/>') + picture(906, -310, 74, 92, "#f3e2c4", '<circle cx="28" cy="42" r="14" fill="#c99a78"/><circle cx="50" cy="48" r="11" fill="#c99a78"/><path d="M8,88Q10,60 28,58Q46,58 50,62Q66,66 68,88Z" fill="#8a6a5a"/>', -3) + '<g transform="translate(240,0)"><path d="M0,-96V-10M-34,0Q0,-24 34,0" stroke="#754521" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-92,-104H92Q104,-74 88,-52Q70,-70 52,-54T16,-54T-20,-54T-56,-54T-88,-52Q-104,-74 -92,-104Z" fill="#fff6e6"/><path d="M-94,-102H94" stroke="#e0c8a4" stroke-width="5"/>' +
    '<g data-s="thOneCup"><path d="M-14,-126H14Q12,-106 0,-104Q-12,-106 -14,-126Z" fill="#c4553f"/><path d="M14,-122q12,2 -2,12" stroke="#c4553f" stroke-width="4" fill="none"/></g></g>' + doorway(1040) + lampOver(470, "#a85c7c")
];
const skins = ["", '<rect x="100" y="-420" width="1080" height="420" fill="url(#thLines)"/>', '<rect x="100" y="-420" width="1080" height="420" fill="url(#thCheck)"/>', "", '<rect x="100" y="-420" width="1080" height="420" fill="url(#thRose)"/>'];
const flat = (k) => '<g transform="translate(0,' + floorY(k) + ')"><rect x="100" y="-424" width="1080" height="430" fill="url(#thWall' + k + ')"/>' + (k === 0 ? '<rect x="100" y="-420" width="1080" height="420" fill="url(#thDots)"/>' : skins[k]) + '<path d="M100,-18H1180V0H100Z" fill="#fff" opacity=".45"/><path d="M100,-420H1180V-404H100Z" fill="#1d120a" opacity=".14"/>' + FLAT[k] + '</g>';

const cloud = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="#fff" opacity=".85"><ellipse rx="120" ry="34"/><ellipse cx="-40" cy="-26" rx="56" ry="38"/><ellipse cx="34" cy="-34" rx="66" ry="46"/></g>';
const bush = (x, s, c) => '<g transform="translate(' + x + ',664) scale(' + s + ')" fill="' + c + '"><circle cx="-60" cy="-40" r="50"/><circle cx="0" cy="-66" r="64"/><circle cx="64" cy="-36" r="48"/><path d="M-110,0H112V-30H-110Z"/></g>';
const SKYBOX = (id) => '<rect x="-3200" y="-2700" width="7000" height="3500" fill="url(#' + id + ')"/>';
const TOP = ROOFY;

export const HOUSE = SKYBOX("thSky") + '<g data-s="thWinterSky">' + SKYBOX("thWinter") + '</g><g data-s="thAutumnSky">' + SKYBOX("thAutumn") + '</g><circle cx="1500" cy="-2150" r="420" fill="url(#thSun)"/><g data-s="thClouds">' + cloud(-700, -1500, 1.6) + cloud(1900, -1000, 1.4) + cloud(-400, -2150, 1.2) + cloud(1750, -1750, 1) + cloud(-900, -500, 1.1) + '</g>' +
  '<path d="M-3200,560Q-1200,440 0,560T2200,520T3800,560V800H-3200Z" fill="#a9cc84"/><path d="M-3200,660H3800V1500H-3200Z" fill="url(#thGrass)"/>' + bush(-260, 1.5, "#5f9348") + bush(-520, 1, "#74a85a") + bush(1520, 1.3, "#5f9348") + bush(1800, 1.8, "#74a85a") +
  '<path d="M60,664V' + TOP + "H1220V664Z" + '" fill="url(#thBrick)"/><path d="M60,664V' + TOP + 'H1220V664Z" fill="url(#thBricks)"/>' + [0, 1, 2, 3, 4].map(flat).join("") + '<rect x="470" y="' + (TOP - 1) + '" width="340" height="62" fill="#bfe3f2"/>' +
  '<g data-s="thDark"><rect x="100" y="' + (floorY(4) - 424) + '" width="1080" height="424" fill="#2a1830"/></g><path data-s="thBeam" d="M470,' + (floorY(4) - 420) + "H810L960," + floorY(4) + "H320Z" + '" fill="url(#thBeam)"/>';

/* The cut edges of the floors, in front of the trunk where it has not come through yet. */
const slab = (y) => '<path d="M60,' + y + "H1220V" + (y + 60) + 'H60Z" fill="url(#thBoard)"/>';
const grain = (y, a, b) => '<path d="M' + a + "," + (y + 3) + "H" + b + '" stroke="#e8bd84" stroke-width="5"/><path d="M' + a + "," + (y + 22) + "H" + b + "M" + a + "," + (y + 42) + "H" + b + '" stroke="#5b3a20" stroke-width="3" opacity=".45"/>';
export const FRONTS = slab(660) + grain(660, 60, 1220) + [1, 2, 3, 4].map((k) => slab(floorY(k)) + grain(floorY(k), 60, 1220)).join("") +
  '<path d="M30,' + TOP + "H470V" + (TOP + 60) + "H30ZM810," + TOP + "H1250V" + (TOP + 60) + 'H810Z" fill="#6b4a4f"/><path d="M30,' + (TOP + 3) + "H470M810," + (TOP + 3) + 'H1250" stroke="#a98088" stroke-width="6"/>' +
  // the skylight: two leaves that fold back
  '<g data-s="thSkyL"><path d="M0,0H170V14H0Z" fill="#fffaf0"/><path d="M10,2H160V9H10Z" fill="#a9dcf0"/></g><g data-s="thSkyR"><path d="M0,0H-170V14H0Z" fill="#fffaf0"/><path d="M-10,2H-160V9H-10Z" fill="#a9dcf0"/></g>' +
  '<path d="M930,' + TOP + "V" + (TOP - 130) + "H1010V" + TOP + 'Z" fill="url(#thBrick)"/><path d="M930,' + TOP + "V" + (TOP - 130) + "H1010V" + TOP + 'Z" fill="url(#thBricks)"/><path d="M920,' + (TOP - 144) + 'H1020V' + (TOP - 124) + 'H920Z" fill="#8a3f34"/>';
/** Where the tree has broken through; draw these after FRONTS and the tree after them. */
export const HOLES = [1, 2, 3, 4].map((k) => '<g data-s="thHole' + k + '" transform="translate(' + TREE + "," + floorY(k) + ')"><path d="M-52,-3L-38,8L-46,24L-30,40L-40,62H42L32,44L48,28L36,10L54,-3Z" fill="#3a2214"/><path d="M-64,-4L-30,-22L-36,-2ZM62,-4L34,-26L36,-2ZM-50,62L-26,84L-30,60ZM52,62L30,80L28,60Z" fill="#c08a52" stroke="#5b3a20" stroke-width="3" stroke-linejoin="round"/></g>').join("");

/* The landing at the top: stairs, a door that has been shut for a long time. Its floor is at y 660. */
export const LANDING = '<g transform="translate(' + LANDX + ',0)"><rect x="-80" y="-60" width="1440" height="850" fill="url(#thLand)"/><path d="M-80,430H1360V660H-80Z" fill="#6f8a7c"/><path d="M-80,426H1360" stroke="#f3ead6" stroke-width="9"/><circle cx="640" cy="60" r="330" fill="url(#thLamp)"/><path d="M640,-60V26" stroke="#4d3b2a" stroke-width="5"/><circle cx="640" cy="44" r="24" fill="#fff6d2"/>' +
  '<path d="M-80,660H1360V790H-80Z" fill="url(#thBoard)"/><path d="M-80,663H1360M-80,700H1360" stroke="#5b3a20" stroke-width="4" opacity=".5"/><path d="M-80,660V560H40V600H110V630H180V660Z" fill="#a9713f"/><path d="M-80,560H40M40,600H110M110,630H180" stroke="#e8bd84" stroke-width="6"/><path d="M-20,560V430M76,600V470M146,630V500M-80,412L170,508" stroke="#5b3a20" stroke-width="11" stroke-linecap="round"/><g fill="#fffaf0"><rect x="300" y="256" width="120" height="86" rx="6"/></g><text x="360" y="288" font-size="22" text-anchor="middle" fill="#3a2a1a" ' + FONT + '>4. Stock</text><path d="M322,306h76M322,322h50" stroke="#a49780" stroke-width="5"/>' +
  '<path d="M786,660V212H1034V660Z" fill="#f3ead6"/><path d="M806,660V232H1014V660Z" fill="#2a1830"/><g data-s="thWarm"><path d="M806,660V232H1014V660Z" fill="#ffdf9a"/><ellipse cx="910" cy="450" rx="190" ry="280" fill="url(#thLamp)"/></g></g>';
/** The door leaf, over whoever stands inside; at(…, { door }) swings it. Knock at LANDX + 806, y 440. */
export const LEAF = '<g data-s="thLeafAt"><g data-s="thLeaf"><path d="M0,0H208V428H0Z" fill="url(#thDoor)" stroke="#1d3a3a" stroke-width="4"/><path d="M28,28H180V170H28ZM28,226H180V398H28Z" fill="none" stroke="#1d3a3a" stroke-width="5" opacity=".7"/><rect x="58" y="182" width="92" height="32" rx="4" fill="#f0cf74" stroke="#9a6f24" stroke-width="3"/><text x="104" y="206" font-size="22" text-anchor="middle" fill="#3a2a1a" ' + FONT + '>Adler</text><circle cx="22" cy="216" r="10" fill="#f0cf74" stroke="#9a6f24" stroke-width="3"/><g fill="none" stroke="#fff" stroke-width="2" opacity=".6"><path d="M208,0L150,58M208,40L168,0M208,70Q176,60 176,40T138,0M208,30Q190,28 190,18T178,0"/></g></g></g>';

/** at(t, { winter, autumn (the sky), curtains (the top flat), sky (the light), door: all 0..1; holes: how many floors are broken through }) */
export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  return (time, { winter = 0, autumn = 0, curtains = 0, sky = 0, door = 0, holes = 0 }) => {
    const t = calm ? 0 : time;
    show("thWinterSky", winter > .01); n.thWinterSky.setAttribute("opacity", winter.toFixed(2)); show("thAutumnSky", autumn > .01); n.thAutumnSky.setAttribute("opacity", autumn.toFixed(2));
    n.thClouds.setAttribute("transform", "translate(" + n1(Math.sin(t * .05) * 160) + ",0)");
    n.thPendulum.setAttribute("transform", "rotate(" + n1(Math.sin(t * Math.PI) * 7) + ",0,-206)"); n.thDrum.setAttribute("transform", "translate(0,-56) rotate(" + n1(t * 300 % 360) + ")");
    show("thClosed", curtains < .5); show("thOpened", curtains >= .5); show("thDark", curtains < .99); n.thDark.setAttribute("opacity", (.42 * (1 - curtains)).toFixed(2));
    show("thBeam", sky > .01); n.thBeam.setAttribute("opacity", (sky * .8).toFixed(2));
    n.thSkyL.setAttribute("transform", "translate(470," + ROOFY + ") rotate(" + n1(-118 * sky) + ")"); n.thSkyR.setAttribute("transform", "translate(810," + ROOFY + ") rotate(" + n1(118 * sky) + ")");
    for (let k = 1; k < 5; k++) show("thHole" + k, k <= holes);
    // the leaf turns away round its right edge
    show("thWarm", door > .01); n.thLeafAt.setAttribute("transform", "translate(" + (LANDX + 1014) + ",232)"); n.thLeaf.setAttribute("transform", "scale(" + (1 - door * .84).toFixed(3) + ",1) translate(-208,0)");
  };
}

/* ---- the tree ---- */

/*
 * An apple tree of any height. Branches [height, side, length, kind] come when the tip has
 * passed them; "holds" leaves room at the end for something to hang, "crown" is the round top. treePuppet(svg)(p): p.h its height, health 1 green .. 0 bare, apples 0..1, shake in units.
 * Things are hung on it with spot(i): the end of branch i in the picture.
 */
const LEAF1 = "M0,0C10,-16 30,-18 42,-4C30,10 12,12 0,0Z";
export function tree(branches) {
  const r = random(97);
  const leaves = branches.map((b, i) => {
    const crown = b[3] === "crown", count = crown ? 110 : 17;
    let o = crown ? '<g opacity=".78">' + [[-92, 20, 62], [-50, -50, 68], [28, -72, 70], [94, -14, 64], [40, 34, 66], [-30, 40, 58]].map(([x, y, q]) => '<circle cx="' + x + '" cy="' + y + '" r="' + q + '"/>').join("") + '</g>' : "";
    for (let j = 0; j < count; j++) {
      const p = crown ? r() : .12 + .9 * j / count, x = crown ? (r() - .5) * 300 : p * b[2], y = crown ? (r() - .5) * 210 : -Math.sin(p * 1.6) * 34 + (j % 2 ? -5 : 5), a = crown ? r() * 360 : (j % 2 ? -62 : 34) + r() * 30, s = .8 + r() * .5;
      o += '<g data-leaf="' + r().toFixed(3) + '" data-x="' + n1(x) + '" data-y="' + n1(y) + '"><g transform="translate(' + n1(x) + "," + n1(y) + ") rotate(" + n1(a) + ") scale(" + n1(s * 10) / 10 + ')"><path d="' + LEAF1 + '"/><path d="M3,0H34" stroke="#0003" stroke-width="2"/></g></g>';
    }
    let apples = "";
    (crown ? [[-96, 24], [-30, -50], [44, 32], [100, -20], [6, 60]] : [[b[2] * .42, 4], [b[2] * .86, 0]].slice(0, b[3] === "holds" ? 1 : 2)).forEach(([x, y]) => { apples += '<g data-apple="' + i + '" transform="translate(' + n1(x) + "," + n1(y) + ')"><path d="M0,-4Q2,4 0,10" stroke="#5b3a20" stroke-width="4" fill="none"/><path d="M0,12C-8,4 -22,8 -21,24C-20,40 -8,46 0,41C8,46 20,40 21,24C22,8 8,4 0,12Z" fill="#d23b34"/><path d="M-14,22Q-13,14 -6,14" stroke="#ff9d86" stroke-width="5" fill="none" stroke-linecap="round"/></g>'; });
    return '<g data-branch="' + i + '">' + (crown ? '<path d="M0,120Q-20,40 -100,10M0,90Q20,20 90,-10M0,120V-60" fill="none" stroke="#7a5232" stroke-width="15" stroke-linecap="round"/>' : '<path d="M0,16Q' + n1(b[2] * .4) + ",-34 " + b[2] + ',-32" fill="none" stroke="#7a5232" stroke-width="14" stroke-linecap="round"/><path d="M4,12Q' + n1(b[2] * .4) + ",-37 " + b[2] * .9 + ',-35" fill="none" stroke="#a87a50" stroke-width="4" stroke-linecap="round"/>') + '<g data-leaves="1">' + o + '</g>' + apples + '</g>';
  }).join("");
  return '<g data-tree="1"><path data-r="trunk" fill="#7a5232" stroke="#4d3320" stroke-width="3" stroke-linejoin="round"/><path data-r="bark" fill="none" stroke="#a87a50" stroke-width="5" stroke-linecap="round" opacity=".8"/>' + leaves + '<g data-r="tip"><g data-leaves="1"><path d="' + LEAF1 + '" transform="rotate(-28) scale(1.15)"/><path d="' + LEAF1 + '" transform="rotate(-140) scale(1.15,-1.15)"/><path d="' + LEAF1 + '" transform="rotate(-86) scale(.9)"/></g></g></g>';
}
const mix = (a, b, p) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * p)).join(",") + ")";

export function treePuppet(svg, branches, base) {
  const root = svg.querySelector("[data-tree]"), q = (s) => root.querySelector(s), trunk = q('[data-r="trunk"]'), bark = q('[data-r="bark"]'), tip = q('[data-r="tip"]');
  const parts = [...root.querySelectorAll("[data-branch]")].map((g) => ({ g, leaves: [...g.querySelectorAll("[data-leaf]")], apples: [...g.querySelectorAll("[data-apple]")], tint: g.querySelector("[data-leaves]") }));
  const tipTint = tip.querySelector("[data-leaves]"), sway = (y) => Math.sin(y * .0061) * 13 + Math.sin(y * .017) * 5;
  let last = "", now = null;
  const spot = (i) => { const [y, side, len, kind] = branches[i], g = Math.max(0, Math.min(1, (now.h - y) / (kind === "crown" ? 220 : 90))); return kind === "crown" ? [TREE, base - y] : [TREE + sway(y) + side * len * g * .96 + now.shake, base - y - 32 * g]; };
  return {
    spot,
    pose(p) {
      now = p;
      const key = [p.h.toFixed(1), p.health.toFixed(2), p.apples.toFixed(2), p.shake.toFixed(1), p.gold.toFixed(2)].join();
      if (key === last) return; last = key;
      const L = [], R = [], M = [], thick = (y) => Math.min(27, 3 + (p.h - y) * .035), n = Math.max(3, Math.ceil(p.h / 44));
      for (let i = 0; i <= n; i++) { const y = p.h * i / n, w = thick(y) * (y < 40 ? 1.25 - y / 160 : 1), x = TREE + sway(y) * Math.min(1, y / 60) + p.shake * Math.min(1, y / 300); L.push(n1(x - w) + "," + n1(base - y)); R.unshift(n1(x + w) + "," + n1(base - y)); M.push(n1(x - w * .35) + "," + n1(base - y)); }
      trunk.setAttribute("d", "M" + L.join("L") + "L" + R.join("L") + "Z"); bark.setAttribute("d", "M" + M.slice(0, -1).join("L"));
      const healthy = [92, 160, 74], ill = [206, 170, 74], autumn = [148, 168, 62], c = p.gold > 0 ? mix(healthy, autumn, p.gold) : mix(ill, healthy, Math.max(0, Math.min(1, p.health * 1.4 - .3)));
      tip.setAttribute("transform", "translate(" + n1(TREE + sway(p.h) * Math.min(1, p.h / 60) + p.shake * Math.min(1, p.h / 300)) + "," + n1(base - p.h) + ") scale(" + (.55 + Math.min(.6, p.h / 500)).toFixed(2) + ")"); tipTint.setAttribute("fill", c);
      parts.forEach((b, i) => {
        const [y, side, , kind] = branches[i], g = Math.max(0, Math.min(1, (p.h - y) / (kind === "crown" ? 220 : 90)));
        b.g.style.display = g > .02 ? "" : "none"; if (g <= .02) return;
        b.g.setAttribute("transform", "translate(" + n1(TREE + sway(y) + p.shake) + "," + n1(base - y) + ") scale(" + (kind === "crown" ? g : side * g).toFixed(3) + "," + g.toFixed(3) + ")");
        b.tint.setAttribute("fill", c);
        b.leaves.forEach((e) => { e.style.display = Number(e.dataset.leaf) < p.health + .02 ? "" : "none"; });
        b.apples.forEach((e, j) => { const s = Math.max(0, Math.min(1, p.apples * 1.6 - j * .15)); e.style.display = s > .02 ? "" : "none"; e.setAttribute("transform", e.getAttribute("transform").replace(/ scale.*/, "") + " scale(" + s.toFixed(2) + ")"); });
      });
    }
  };
}
