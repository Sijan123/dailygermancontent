/*
 * A little house at the edge of a forest: OUTSIDE (autumn, with SNOW to fade in
 * over it), WOODS (snow at night, trunks that scroll) and INSIDE (a stove, a desk).
 * Each is a full 1280x720 picture; show one at a time. PAINT goes in <defs>.
 * Ids start with "cb". The house door is at x 250, its sill at y 612.
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const PAINT =
  fade("cbSky", [[0, "#8fbfd6"], [.6, "#f3dfb8"], [1, "#f6c98c"]]) + fade("cbSkySnow", [[0, "#aab8cb"], [1, "#e4e8ee"]]) + fade("cbNight", [[0, "#111b3a"], [1, "#31477a"]]) +
  fade("cbHill1", [[0, "#9db4b6"], [1, "#c3c9ab"]]) + fade("cbHill2", [[0, "#8da274"], [1, "#b2b06c"]]) + fade("cbGrass", [[0, "#b9ad58"], [1, "#7f8a3c"]]) + fade("cbSnow", [[0, "#fbfcff"], [1, "#c3d0e6"]]) +
  fade("cbLog", [[0, "#a8703f"], [.5, "#8a5730"], [1, "#6a4022"]]) + fade("cbRoof", [[0, "#8c4a3a"], [1, "#6a332b"]]) + fade("cbDoor", [[0, "#4f7a72"], [1, "#355a55"]], true) + fade("cbBrook", [[0, "#9ed0de"], [1, "#4f94b4"]]) +
  fade("cbTrunk", [[0, "#1c2540"], [.6, "#34436c"], [1, "#222c4d"]], true) + fade("cbWoodsSnow", [[0, "#8ba0cc"], [1, "#5a6ea4"]]) +
  fade("cbWall", [[0, "#b9875a"], [1, "#94633b"]]) + fade("cbFloor", [[0, "#8b5a35"], [1, "#5d3a21"]]) + fade("cbStove", [[0, "#2c2f36"], [.5, "#525863"], [1, "#2c2f36"]], true) +
  round("cbGlow", [[0, "#ffdf96", .85], [.4, "#ffc566", .35], [1, "#ffb64a", 0]]) + round("cbShade", [[0, "#1d120a", .45], [1, "#1d120a", 0]]) + round("cbFire", [[0, "#fff1b0"], [.5, "#ffb03a"], [1, "#e2571c"]]) +
  '<radialGradient id="cbEdge" cx=".5" cy=".45" r=".72"><stop offset=".55" stop-color="#0c1430" stop-opacity="0"/><stop offset="1" stop-color="#0c1430" stop-opacity=".4"/></radialGradient>';

/* ---- trees ---- */

function leafy(x, y, s, tones, seed) {
  const r = random(seed), blobs = Array.from({ length: 11 }, () => [(r() - .5) * 110, -120 - r() * 95, 26 + r() * 18]);
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-10,4C-6,-40 -8,-80 -4,-130H6C8,-80 6,-40 12,4Z" fill="#6b4a33"/><path d="M0,-90L-26,-124M2,-104L26,-132" stroke="#6b4a33" stroke-width="7" stroke-linecap="round"/>' +
    [[0, 0, 0, 1.12], [1, 5, -7, .92], [2, 12, -15, .5]].map(([i, dx, dy, k]) => '<g fill="' + tones[i] + '">' + blobs.map(([a, b, q]) => '<circle cx="' + n1(a + dx) + '" cy="' + n1(b + dy) + '" r="' + n1(q * k) + '"/>').join("") + '</g>').join("") + '</g>';
}
const firShape = "M0,-210L-30,-150H-16L-48,-92H-28L-66,-24H66L28,-92H48L16,-150H30Z";
const fir = (x, y, s, dark, lit, snow) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-8,-26H8V6H-8Z" fill="#4a3426"/><path d="' + firShape + '" fill="' + dark + '"/><path d="M0,-210L30,-150H16L48,-92H28L66,-24H14C26,-90 10,-150 0,-210Z" fill="' + lit + '"/>' +
  (snow ? '<path d="M0,-212L-31,-150Q-16,-162 -4,-152Q12,-164 31,-150ZM-18,-148L-49,-92Q-30,-108 -14,-94Q6,-110 22,-96Q36,-104 49,-92L18,-148Q0,-138 -18,-148ZM-30,-90L-67,-24Q-44,-42 -26,-26Q-4,-44 18,-28Q42,-44 67,-24L30,-90Q0,-78 -30,-90Z" fill="' + snow + '" opacity=".93"/>' : "") + '</g>';

const GOLD = ["#a9642a", "#d08a33", "#f0b957"], RED = ["#97402c", "#c25a38", "#e58a56"];
const WOOD = [[905, 408, .5], [1000, 404, .62], [1105, 412, .7], [1205, 416, .8], [1290, 422, .95]];

/* ---- outside ---- */

const logs = Array.from({ length: 9 }, (_, i) => '<rect x="-60" y="' + (268 + i * 39) + '" width="392" height="38" rx="17" fill="url(#cbLog)"/><circle cx="332" cy="' + (287 + i * 39) + '" r="18" fill="#b98350"/><circle cx="332" cy="' + (287 + i * 39) + '" r="10" fill="none" stroke="#8a5730" stroke-width="3"/>').join("");
const HOUSE = '<ellipse cx="170" cy="622" rx="260" ry="16" fill="#3c3a1c" opacity=".3"/>' + logs +
  '<g data-s="cbWindowGlow" opacity="0"><circle cx="112" cy="430" r="150" fill="url(#cbGlow)"/></g><rect x="52" y="372" width="120" height="116" rx="5" fill="#6a4022"/><rect x="62" y="382" width="100" height="96" fill="#ffe2a0"/><path d="M62,382H162V478H62Z" fill="#7fa8ba" data-s="cbPane"/><path d="M112,382V478M62,430H162" stroke="#6a4022" stroke-width="8"/><path d="M46,488H178V500H46Z" fill="#7d4c2a"/><g fill="#c8503f"><circle cx="70" cy="484" r="8"/><circle cx="92" cy="481" r="9"/><circle cx="132" cy="482" r="9"/><circle cx="154" cy="485" r="7"/></g>' +
  // doorway: warm inside, and the door over it
  '<rect x="196" y="406" width="112" height="208" rx="6" fill="#5d3a21"/><g data-s="cbInside"><rect x="206" y="416" width="92" height="198" fill="#ffd27c"/><path d="M206,560H298V614H206Z" fill="#c98a4a"/><circle cx="252" cy="500" r="120" fill="url(#cbGlow)"/></g>' +
  '<g data-s="cbDoor"><rect x="206" y="416" width="92" height="198" rx="4" fill="url(#cbDoor)"/><path d="M229,418V612M252,418V612M275,418V612" stroke="#2a4844" stroke-width="2.5"/><path d="M206,460H298M206,566H298" stroke="#2a4844" stroke-width="7"/><circle cx="286" cy="520" r="6" fill="#e8c35c"/></g>' +
  '<path d="M190,612H330V628H190Z" fill="#8c8577"/><path d="M190,612H330" stroke="#c4bdac" stroke-width="3"/>' +
  '<rect x="30" y="86" width="52" height="110" fill="#8c7f74"/><path d="M24,80H88V96H24Z" fill="#6f645b"/><g data-s="cbSmoke" fill="#fff"><circle r="17"/><circle r="21"/><circle r="25"/></g>' +
  '<path d="M-90,276L120,128L392,276L374,296L120,160L-90,300Z" fill="#5a2a24"/><path d="M-90,276L120,128L392,276H-90Z" fill="url(#cbRoof)"/><path d="M-40,240H326M10,204H258M62,168H192" stroke="#53251f" stroke-width="3" opacity=".6"/>' +
  '<path d="M334,352H352" stroke="#4a3426" stroke-width="5"/><path d="M344,352V364" stroke="#4a3426" stroke-width="3"/><g data-s="cbLampGlow" opacity="0"><circle cx="346" cy="382" r="150" fill="url(#cbGlow)"/></g><path d="M334,366H358L354,398H338Z" fill="#ffe09a" stroke="#4a3426" stroke-width="3.5"/>';

const fence = (snow) => [[640, 548], [700, 552], [832, 560], [892, 566]].map(([x, y]) => '<rect x="' + (x - 7) + '" y="' + (y - 74) + '" width="14" height="82" rx="4" fill="#9a7048"/><rect x="' + (x - 7) + '" y="' + (y - 74) + '" width="5" height="82" fill="#6f4c2e"/>' + (snow ? '<path d="M' + (x - 11) + "," + (y - 70) + "Q" + x + "," + (y - 92) + " " + (x + 11) + "," + (y - 70) + 'Z" fill="#fff"/>' : "")).join("") +
  [[600, 490, 706, 494], [600, 520, 706, 524], [826, 502, 940, 510], [826, 532, 940, 540]].map(([a, b, c, d]) => '<path d="M' + a + "," + b + "L" + c + "," + d + '" stroke="#9a7048" stroke-width="11" stroke-linecap="round"/>' + (snow ? '<path d="M' + a + "," + (b - 6) + "L" + c + "," + (d - 6) + '" stroke="#fff" stroke-width="8" stroke-linecap="round"/>' : "")).join("");
const PATH = "M1130,440C1060,452 1010,470 930,492C860,510 820,540 766,560C660,600 480,600 300,622L330,664C520,650 720,640 830,590C900,556 960,520 1010,498C1060,476 1110,464 1160,452Z";
const BROOK = "M962,424C986,446 890,480 960,520C1050,570 1080,620 1040,740H1190C1190,640 1160,590 1060,530C990,486 1040,452 984,424Z";
const STONES = [[952, 500], [984, 492], [1014, 484]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="17" ry="8" fill="#5d6b70"/><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="8" fill="#a9b1ae"/>').join("");
let tufts = "", leaves = "";
{ const r = random(5);
  for (let i = 0; i < 70; i++) { const x = 380 + r() * 900, y = 470 + r() * 240, s = .5 + (y - 430) / 300; tufts += "M" + n1(x) + "," + n1(y) + "l" + n1(-5 * s) + "," + n1(-13 * s) + "M" + n1(x) + "," + n1(y) + "l" + n1(1 * s) + "," + n1(-17 * s) + "M" + n1(x) + "," + n1(y) + "l" + n1(7 * s) + "," + n1(-12 * s); }
  for (let i = 0; i < 46; i++) { const x = 360 + r() * 920, y = 480 + r() * 230; leaves += '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="6" ry="3.4" transform="rotate(' + n1(r() * 90 - 45) + " " + n1(x) + " " + n1(y) + ')" fill="' + (i % 2 ? "#d9822f" : "#b8482e") + '"/>'; } }

const flakes = (seed, count, size, key) => { const r = random(seed); let one = "";
  for (let i = 0; i < count; i++) one += '<circle cx="' + n1(-60 + r() * 1400) + '" cy="' + n1(r() * 800) + '" r="' + n1(size * (.6 + r() * .7)) + '"/>';
  return '<g data-s="' + key + '" fill="#fff"><g>' + one + '</g><g transform="translate(0,-800)">' + one + '</g></g>'; };

/** What lies behind the people. */
export const OUTSIDE = '<g data-s="cbOut"><rect x="-80" y="-60" width="1440" height="560" fill="url(#cbSky)"/><circle cx="860" cy="250" r="190" fill="url(#cbGlow)"/><circle cx="860" cy="250" r="34" fill="#fff4cf"/>' +
  '<path d="M-80,420C160,300 330,330 520,360C700,250 900,280 1040,340C1160,290 1260,300 1360,330V520H-80Z" fill="url(#cbHill1)"/><path d="M-80,440C300,380 600,400 820,412C1000,380 1180,390 1360,400V560H-80Z" fill="url(#cbHill2)"/>' +
  WOOD.map(([x, y, s], i) => fir(x - 50, y, s * .95, "#3c5b40", "#567a4c") + leafy(x, y + 4, s, i % 2 ? RED : GOLD, 11 + i * 7)).join("") +
  '<path d="M-80,452C300,420 700,430 960,420C1120,414 1240,420 1360,424V780H-80Z" fill="url(#cbGrass)"/><path d="' + PATH + '" fill="#d8bd86"/><path d="' + BROOK + '" fill="url(#cbBrook)"/><path d="M968,470C940,490 1010,520 1050,556M1100,600C1120,640 1118,680 1110,712" fill="none" stroke="#e4f5f8" stroke-width="5" stroke-linecap="round" opacity=".7"/>' + STONES +
  '<path d="' + tufts + '" stroke="#5f6e2a" stroke-width="3" stroke-linecap="round" opacity=".55"/>' + leaves + fence() +
  '<g data-s="cbSnowy"><rect x="-80" y="-60" width="1440" height="520" fill="url(#cbSkySnow)"/><path d="M-80,420C160,300 330,330 520,360C700,250 900,280 1040,340C1160,290 1260,300 1360,330V520H-80Z" fill="#d3dbe8"/><path d="M-80,440C300,380 600,400 820,412C1000,380 1180,390 1360,400V560H-80Z" fill="#e2e8f1"/>' +
    WOOD.map(([x, y, s]) => fir(x - 50, y, s * .95, "#38554b", "#4b6b5c", "#fff") + fir(x + 14, y + 4, s * 1.1, "#38554b", "#4b6b5c", "#fff")).join("") +
    '<path d="M-80,452C300,420 700,430 960,420C1120,414 1240,420 1360,424V780H-80Z" fill="url(#cbSnow)"/><path d="' + BROOK + '" fill="#a9cde0"/><path d="M968,470C940,490 1010,520 1050,556M1100,600C1120,640 1118,680 1110,712" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>' + STONES + '<path d="M420,560Q520,540 600,566M700,640Q820,620 900,650M480,680Q560,664 650,690" fill="none" stroke="#b4c4e0" stroke-width="5" stroke-linecap="round" opacity=".7"/>' + fence(true) + '</g>' +
  '<g data-s="cbDark"><path d="M-80,-60H1360V780H-80Z" fill="#14204a" opacity=".62"/></g>' + HOUSE +
  '<g data-s="cbSnowRoof"><path d="M-90,272L120,120L394,272Q372,292 350,276Q318,298 286,276Q250,300 214,278Q176,300 140,278Q100,300 62,278Q20,300 -20,278Q-60,296 -90,280Z" fill="#fff"/><path d="M-60,250L120,128L150,146C60,180 0,220 -60,262Z" fill="#c9d6ec" opacity=".7"/><path d="M22,82Q56,56 90,82V90H22ZM44,488Q112,474 180,488V494H44ZM186,612Q260,598 334,612V620H186Z" fill="#fff"/></g></g>';

/* ---- the woods at night ---- */

export const LOOP = 1500;
const trunks = (seed, count, w, y, tone) => { const r = random(seed); let out = "";
  for (let i = 0; i < count; i++) { const x = (i + .2 + r() * .6) * LOOP / count, s = w * (.7 + r() * .6), b = y + r() * 14;
    out += '<path d="M' + n1(x - s) + "," + n1(b) + "C" + n1(x - s * .6) + "," + n1(b - 40) + " " + n1(x - s * .7) + ",200 " + n1(x - s * .6) + ",-80H" + n1(x + s * .6) + "C" + n1(x + s * .7) + ",200 " + n1(x + s * .6) + "," + n1(b - 40) + " " + n1(x + s) + "," + n1(b) + 'Z" fill="' + tone + '"/><path d="M' + n1(x - s * 1.5) + "," + n1(b + 4) + "Q" + n1(x) + "," + n1(b - 26) + " " + n1(x + s * 1.5) + "," + n1(b + 4) + 'Z" fill="#a9b9dd"/><path d="M' + n1(x + s * .5) + ",180l" + n1(s * 2.6) + ",-46M" + n1(x - s * .5) + ",120l" + n1(-s * 2.2) + ',-50" stroke="' + (tone[0] === "u" ? "#2a365c" : tone) + '" stroke-width="' + n1(s * .45) + '" stroke-linecap="round"/><path d="M' + n1(x + s * .8) + ",168l" + n1(s * 2.2) + ',-39" stroke="#c3cfea" stroke-width="' + n1(s * .2) + '" stroke-linecap="round"/>'; }
  return out + '<g transform="translate(' + LOOP + ',0)">' + out + '</g>'; };
export const WOODS = '<g data-s="cbWoods"><rect x="-80" y="-60" width="1440" height="840" fill="url(#cbNight)"/><g data-s="cbFar" opacity=".6">' + trunks(3, 13, 14, 470, "#26345f") + '</g><rect x="-80" y="462" width="1440" height="330" fill="#7e93c2"/><g data-s="cbMid">' + trunks(8, 7, 26, 520, "url(#cbTrunk)") + '</g><path d="M-80,520Q300,490 640,512T1360,506V780H-80Z" fill="url(#cbWoodsSnow)"/></g>';
export const WOODS_FRONT = '<g data-s="cbWoodsFront"><path d="M-80,690Q200,660 520,684T1360,676V790H-80Z" fill="#6c81b5"/><path d="M-80,690Q200,660 520,684T1360,676" fill="none" stroke="#a9b9dd" stroke-width="6"/></g>';
export const SNOWFALL = flakes(17, 90, 2.4, "cbFlakes1") + flakes(41, 46, 4.4, "cbFlakes2");

/* ---- inside ---- */

const planks = Array.from({ length: 12 }, (_, i) => '<path d="M-80,' + (i * 48 - 20) + 'H1360" stroke="#7a4e2c" stroke-width="3" opacity=".5"/>').join("");
export const INSIDE = '<g data-s="cbIn"><rect x="-80" y="-60" width="1440" height="620" fill="url(#cbWall)"/>' + planks + '<rect x="-80" y="556" width="1440" height="230" fill="url(#cbFloor)"/><path d="M-80,556H1360" stroke="#5d3a21" stroke-width="8"/><path d="M-80,618H1360M-80,684H1360M200,556L120,780M520,556L490,780M840,556L870,780M1140,556L1230,780" stroke="#452a17" stroke-width="3" opacity=".5"/>' +
  // window, with the night outside
  '<rect x="560" y="126" width="230" height="210" rx="6" fill="#6a4022"/><rect x="574" y="140" width="202" height="182" fill="url(#cbNight)"/><path d="M574,290Q640,262 700,284T776,276V322H574Z" fill="#8fa3cf"/><path d="M620,286l-16,0l16,-46l16,46ZM722,280l-20,0l20,-60l20,60Z" fill="#26345f"/><circle cx="740" cy="172" r="15" fill="#fdf3cf"/><g fill="#fff" opacity=".85"><circle cx="600" cy="170" r="3"/><circle cx="640" cy="200" r="3"/><circle cx="690" cy="160" r="2.6"/><circle cx="668" cy="236" r="3"/><circle cx="756" cy="220" r="3"/><circle cx="604" cy="238" r="2.4"/></g><path d="M675,140V322M574,230H776" stroke="#6a4022" stroke-width="10"/><path d="M548,336H802V350H548Z" fill="#7d4c2a"/><path d="M548,120C560,200 552,270 536,336H600C606,260 604,190 598,120ZM802,120C790,200 798,270 814,336H750C744,260 746,190 752,120Z" fill="#b84b41"/><path d="M536,116H814" stroke="#4a3426" stroke-width="9" stroke-linecap="round"/>' +
  // maps on the wall
  [[330, 150, 150, 110, -2], [372, 290, 118, 90, 3]].map(([x, y, w, h, a]) => '<g transform="translate(' + x + "," + y + ") rotate(" + a + ')"><rect width="' + w + '" height="' + h + '" fill="#f3e4c0" stroke="#c9ad74" stroke-width="3"/><path d="M14,' + h * .7 + "Q" + w * .3 + "," + h * .2 + " " + w * .55 + "," + h * .6 + "T" + (w - 14) + "," + h * .3 + '" fill="none" stroke="#5f97ab" stroke-width="5"/><path d="M' + w * .6 + "," + h * .8 + "l12,-22l12,22ZM" + w * .2 + "," + h * .4 + 'l10,-18l10,18Z" fill="#5f7a48"/><circle cx="' + w / 2 + '" cy="3" r="4" fill="#b84b41"/></g>').join("") +
  // stove
  '<circle cx="1050" cy="440" r="330" fill="url(#cbGlow)"/><path d="M1034,-60H1066V300H1034Z" fill="url(#cbStove)"/><path d="M970,300H1130L1142,330H958Z" fill="#6a717d"/><rect x="966" y="328" width="168" height="230" rx="10" fill="url(#cbStove)"/><path d="M982,556V588M1118,556V588" stroke="#2c2f36" stroke-width="16" stroke-linecap="round"/><rect x="990" y="392" width="120" height="108" rx="12" fill="#1c1410"/><g data-s="cbFlames"><path d="M1008,496C1000,460 1024,452 1028,424C1046,444 1042,460 1052,440C1064,404 1080,452 1078,460C1096,456 1096,480 1090,496Z" fill="url(#cbFire)"/></g><path d="M990,424H1110M990,462H1110" stroke="#1c1410" stroke-width="5"/><rect x="990" y="392" width="120" height="108" rx="12" fill="none" stroke="#7a828f" stroke-width="6"/><path d="M1010,300C1004,262 1066,262 1062,300Z" fill="#4f7a72"/><path d="M1060,286L1080,272" stroke="#4f7a72" stroke-width="9" stroke-linecap="round"/><path d="M1014,274Q1036,250 1058,274" fill="none" stroke="#2c2f36" stroke-width="5"/>' +
  '<ellipse cx="800" cy="652" rx="250" ry="44" fill="#a8453d"/><ellipse cx="800" cy="652" rx="218" ry="34" fill="none" stroke="#f0cf8a" stroke-width="6" stroke-dasharray="18 10"/></g>';

/** The desk she draws at, its top at y -118; stands at 0,0. */
export const DESK = '<ellipse cx="4" cy="2" rx="100" ry="10" fill="#1d120a" opacity=".25"/><path d="M-62,-96L-76,2M66,-104L82,2" stroke="#6a4022" stroke-width="13" stroke-linecap="round"/><path d="M-66,-40H72" stroke="#6a4022" stroke-width="9"/><path d="M-88,-104L84,-140L98,-126L-80,-90Z" fill="#b27a45"/><path d="M-80,-90L98,-126V-112L-80,-76Z" fill="#7d4c2a"/><path d="M-62,-106L62,-132L74,-124L-54,-97Z" fill="#fdf3d8"/><path d="M-40,-107Q-10,-120 10,-112T52,-124" fill="none" stroke="#5f97ab" stroke-width="3"/><path d="M70,-138V-156H88V-134Z" fill="#35567b"/>';

/** `n`: nodes by data-s name. at(t, where, { snow, dark, open, walk }) shows one place: "out", "woods" or "in". */
export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  return (time, where, { snow = 0, dark = 0, open = 0, walk = 0, falling = 0 }) => {
    const t = calm ? 0 : time;
    show("cbOut", where === "out"); show("cbWoods", where === "woods"); show("cbWoodsFront", where === "woods"); show("cbIn", where === "in");
    show("cbFlakes1", falling > 0); show("cbFlakes2", falling > 0);
    n.cbFlakes1.setAttribute("transform", "translate(" + n1(Math.sin(t * .6) * 20) + "," + n1((t * 60) % 800 - 20) + ")");
    n.cbFlakes2.setAttribute("transform", "translate(" + n1(Math.sin(t * .8 + 1) * 30) + "," + n1((t * 110) % 800 - 20) + ")");
    if (where === "out") {
      show("cbSnowy", snow > 0); show("cbSnowRoof", snow > 0); show("cbDark", dark > 0); show("cbInside", open > .02);
      n.cbDark.setAttribute("opacity", dark); n.cbWindowGlow.setAttribute("opacity", dark); n.cbLampGlow.setAttribute("opacity", dark); n.cbPane.setAttribute("opacity", n1(1 - dark));
      // the door swings inwards on its left edge
      n.cbDoor.setAttribute("transform", "translate(206,0) scale(" + (1 - open * .86).toFixed(3) + ",1) translate(-206,0)");
      [...n.cbSmoke.children].forEach((c, i) => { const p = ((t * .22 + i / 3) % 1); c.setAttribute("transform", "translate(" + n1(56 + p * 46 + Math.sin(t + i) * 5) + "," + n1(72 - p * 110) + ") scale(" + n1(.5 + p) + ")"); c.setAttribute("opacity", (.6 * (1 - p)).toFixed(2)); });
    } else if (where === "woods") {
      n.cbFar.setAttribute("transform", "translate(" + n1(-((walk * .4) % LOOP) - 60) + ",0)");
      n.cbMid.setAttribute("transform", "translate(" + n1(-(walk % LOOP) - 60) + ",0)");
    } else n.cbFlames.setAttribute("transform", "translate(1048,496) scale(1," + (1 + Math.sin(t * 9) * .06 + Math.sin(t * 5.3) * .05).toFixed(3) + ") translate(-1048,-496)");
  };
}
