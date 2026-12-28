/*
 * A village with a windmill. "village" (1280x720: bakery and tailor on the left, the mill on
 * its mound on the right, by day or night, with or without a party), "inside" (the cogwheel,
 * the millstones, a poster), "room" (a bedroom at night with a window that looks at the mill)
 * and "way" (at night across a meadow, through a wood and up to a flat mountain top: a
 * strip from x 0 to 5000, move the camera; its ground is at wayY(x), the top starts at TOPX).
 *
 * PAINT goes in <defs>. SKIES stay outside the moving world; then BACK, the people, FRONT.
 * Show one place at a time: alive(n, calm)(t, { place, turn: degrees of the sails, night 0..1,
 * fest, flour 0..1, line: the washing line, camX }). People stand at about y 660 in the village, 650
 * inside and in the room. sailTip(turn, i) is the end of sail i. Ids start with "wm".
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

export const HUB = [945, 214], SAIL = 186, TOPX = 3900, TOPY = 60, CAKE = [640, 548], LINE = [330, 800, 396];
export const sailTip = (turn, i = 0) => { const a = (turn + i * 90) * Math.PI / 180; return [HUB[0] + Math.sin(a) * SAIL, HUB[1] - Math.cos(a) * SAIL]; };
const smooth = (p) => p * p * (3 - 2 * p);
/** The ground of the way: flat, then up, then the flat top. */
export const wayY = (x) => 640 - (640 - TOPY) * smooth(Math.max(0, Math.min(1, (x - 2500) / (TOPX - 2500))));

export const PAINT =
  fade("wmDay", [[0, "#6fb7e4"], [.65, "#cdeaf5"], [1, "#fdf0cf"]]) + fade("wmNight", [[0, "#0e1739"], [.6, "#2a3d77"], [1, "#5a6aa6"]]) + fade("wmHill1", [[0, "#9cc7a4"], [1, "#b9d79a"]]) + fade("wmHill2", [[0, "#86b963"], [1, "#a5c866"]]) + fade("wmMound", [[0, "#7fb455"], [1, "#5c9142"]]) +
  fade("wmSquare", [[0, "#ddc49b"], [1, "#b5946a"]]) + fade("wmTower", [[0, "#cfc6b8"], [.4, "#fffaf0"], [1, "#bdb3a4"]], true) + fade("wmCap", [[0, "#c9634a"], [1, "#8c3b2e"]]) + fade("wmRoof", [[0, "#d1694b"], [1, "#a3452f"]]) + fade("wmRoof2", [[0, "#6f7f9c"], [1, "#4b5a78"]]) + fade("wmWood", [[0, "#a9713f"], [1, "#6d4526"]]) +
  fade("wmPlank", [[0, "#b98a58"], [1, "#8c6038"]]) + fade("wmBoard", [[0, "#94683f"], [1, "#5d3d23"]]) + fade("wmStone", [[0, "#d5d2ca"], [1, "#918d86"]]) + fade("wmSack", [[0, "#f1e2c2"], [1, "#cbb387"]]) + fade("wmLit", [[0, "#fff2b8"], [1, "#ffc766"]]) +
  fade("wmRoomWall", [[0, "#3b4a80"], [1, "#59689c"]]) + fade("wmQuilt", [[0, "#d9705a"], [1, "#a8463c"]]) + fade("wmDusk", [[0, "#56749c"], [1, "#33507c"]]) + fade("wmRockN", [[0, "#8d9cc4"], [1, "#48568a"]]) +
  round("wmSun", [[0, "#fffbe0"], [.3, "#ffe68a"], [.36, "#ffe68a", .5], [1, "#ffe68a", 0]]) + round("wmGlow", [[0, "#ffe9a8", .85], [.4, "#ffcf72", .35], [1, "#ffbf4a", 0]]) + round("wmMoonGlow", [[0, "#fff8dc", .55], [1, "#fff8dc", 0]]) + round("wmShade", [[0, "#1d120a", .4], [1, "#1d120a", 0]]) +
  '<pattern id="wmCobble" width="92" height="40" patternUnits="userSpaceOnUse"><path d="M6,10Q22,2 38,10T38,16Q20,22 6,16ZM52,10Q68,3 86,10V16Q68,22 52,16ZM-18,30Q0,22 16,30V36Q0,42 -18,36ZM28,30Q46,22 64,30V36Q46,42 28,36ZM74,30Q92,22 108,30V36Q92,42 74,36Z" fill="#8a6a48" opacity=".2"/></pattern>';

/* ---- small things ---- */

const cloud = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="#fff" opacity=".9"><ellipse rx="70" ry="22"/><circle cx="-26" cy="-14" r="26"/><circle cx="14" cy="-22" r="34"/><circle cx="46" cy="-8" r="20"/></g>';
const moon = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r * 3 + '" fill="url(#wmMoonGlow)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fdf3cf"/><g fill="#e6d5a0" opacity=".7"><circle cx="' + (x - r * .35) + '" cy="' + (y - r * .2) + '" r="' + r * .17 + '"/><circle cx="' + (x + r * .3) + '" cy="' + (y + r * .3) + '" r="' + r * .22 + '"/><circle cx="' + (x + r * .1) + '" cy="' + (y - r * .5) + '" r="' + r * .1 + '"/></g>';
const stars = (seed, w, h, count) => { const r = random(seed); let o = ""; for (let i = 0; i < count; i++) o += '<circle cx="' + n1(r() * w) + '" cy="' + n1(r() * h) + '" r="' + n1(1 + r() * 1.8) + '" opacity="' + n1(.4 + r() * .6) + '"/>'; return '<g fill="#fff">' + o + '</g>'; };
const fir = (x, y, s, c, d) => '<g transform="translate(' + n1(x) + "," + n1(y) + ") scale(" + n1(s * 10) / 10 + ')"><path d="M-9,6V-34H9V6Z" fill="#33283a"/><path d="M0,-250L-36,-176H-18L-56,-104H-32L-76,-24H76L32,-104H56L18,-176H36Z" fill="' + c + '"/><path d="M0,-250L36,-176H18L56,-104H32L76,-24H20Q30,-120 0,-250Z" fill="' + d + '"/></g>';

/* One sail, pointing up from the hub. */
const sail = '<path d="M-5,10L-4,-' + SAIL + 'H4L5,10Z" fill="url(#wmWood)" stroke="#4e321c" stroke-width="2"/><path d="M4,-' + (SAIL - 4) + 'H44V-48H4Z" fill="#fff8e6" stroke="#6d4526" stroke-width="4" stroke-linejoin="round"/><path d="M24,-' + (SAIL - 4) + "V-48M4,-154H44M4,-126H44M4,-98H44M4,-72H44" + '" stroke="#a9713f" stroke-width="3" opacity=".75"/>';
const SAILS = [0, 90, 180, 270].map((a) => '<g transform="rotate(' + a + ')">' + sail + '</g>').join("") + '<circle r="15" fill="url(#wmCap)" stroke="#4e321c" stroke-width="4"/><circle r="5" fill="#f0c86a"/>';

/* Windows give their panes twice: by day, and lit (drawn over the night). */
const lit = [];
const win = (x, y, w, h, box) => { lit.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#wmLit)"/><path d="M' + (x + w / 2) + "," + y + "v" + h + "M" + x + "," + (y + h / 2) + "h" + w + '" stroke="#8a5a34" stroke-width="4"/><circle cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" r="' + w * 1.1 + '" fill="url(#wmGlow)" opacity=".6"/>');
  return '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="3" fill="#fffaf0" stroke="#8a5a34" stroke-width="2"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#9fd0e6"/><path d="M' + (x + 4) + "," + (y + h - 6) + "L" + (x + w * .6) + "," + (y + 4) + '" stroke="#fff" stroke-width="6" opacity=".5"/><path d="M' + (x + w / 2) + "," + y + "v" + h + "M" + x + "," + (y + h / 2) + "h" + w + '" stroke="#fffaf0" stroke-width="4"/>' +
    (box ? '<path d="M' + (x - 8) + "," + (y + h + 4) + "h" + (w + 16) + 'v12h' + -(w + 16) + 'Z" fill="#a9713f"/>' + [0, 1, 2, 3].map((i) => '<circle cx="' + (x + 4 + i * (w - 8) / 3) + '" cy="' + (y + h) + '" r="8" fill="' + (i % 2 ? "#e2574c" : "#f4b63f") + '"/>').join("") : ""); };
const beams = (d) => '<path d="' + d + '" fill="none" stroke="#7a4e2c" stroke-width="9" stroke-linejoin="round"/>';
const tiles = (x, y, w, h, roof) => { let o = ""; for (let r = 1; r < 5; r++) { const p = r / 5; o += "M" + n1(x + w / 2 - (w / 2 + 18) * p) + "," + n1(y + h * p) + "H" + n1(x + w / 2 + (w / 2 + 18) * p); } return '<path d="M' + (x - 18) + "," + (y + h) + "L" + (x + w / 2) + "," + y + "L" + (x + w + 18) + "," + (y + h) + 'Z" fill="url(#' + roof + ')" stroke="#5d2b20" stroke-width="3" stroke-linejoin="round"/><path d="' + o + '" stroke="#000" stroke-width="3" opacity=".14" stroke-dasharray="16 5"/>'; };

const BAKERY = '<path d="M262,300V214H292V332Z" fill="#a85a42" stroke="#6b3324" stroke-width="3"/><rect x="50" y="376" width="256" height="224" fill="#fbeed0"/>' + beams("M54,380V598M302,380V598M50,380H306M50,474H306M54,380L110,474M302,380L246,474M178,474V598") + tiles(50, 236, 256, 142, "wmRoof") + win(152, 300, 52, 46) + win(134, 398, 88, 58, true) +
  '<rect x="194" y="502" width="66" height="98" rx="4" fill="url(#wmWood)" stroke="#4e321c" stroke-width="3"/><circle cx="248" cy="554" r="4" fill="#f0c86a"/>' + win(76, 506, 84, 58) + '<path d="M66,496H170L180,520Q172,530 163,520T146,520T129,520T112,520T95,520T78,520T56,520Z" fill="#fff"/><path d="M83,496H100L95,520Q86,530 78,520ZM117,496H134L129,520Q120,530 112,520ZM151,496H170L180,520Q172,530 163,520Z" fill="#e2574c"/>' +
  '<g transform="translate(330,404)"><path d="M-26,-4H34" stroke="#4e321c" stroke-width="5"/><g transform="translate(12,30)"><path d="M0,-32V-22" stroke="#4e321c" stroke-width="3"/><path d="M-2,-4C-34,-34 -44,8 -14,10C-6,10 0,2 0,-4C0,2 6,10 14,10C44,8 34,-34 2,-4C-10,8 -16,18 -22,20M-2,-4C10,8 16,18 22,20" fill="none" stroke="#b96f2c" stroke-width="8" stroke-linecap="round"/></g></g>';
const TAILOR = '<rect x="388" y="396" width="206" height="196" fill="#cfe3df"/>' + beams("M392,400V590M590,400V590M388,400H594M388,484H594M392,484L440,400M590,484L542,400M490,484V590") + tiles(388, 274, 206, 124, "wmRoof2") + win(464, 330, 52, 44) + win(456, 416, 70, 52, true) + win(410, 506, 62, 54) + '<rect x="514" y="500" width="58" height="92" rx="4" fill="#3f7f86" stroke="#234c52" stroke-width="3"/><circle cx="524" cy="548" r="4" fill="#f0c86a"/>' +
  '<g transform="translate(608,428)"><path d="M-16,-4H34" stroke="#4e321c" stroke-width="5"/><path d="M12,-4V8" stroke="#4e321c" stroke-width="3"/><path d="M-4,12L26,52M28,12L-2,52" stroke="#6b7a86" stroke-width="7" stroke-linecap="round"/><circle cx="-6" cy="58" r="8" fill="none" stroke="#c9443f" stroke-width="6"/><circle cx="30" cy="58" r="8" fill="none" stroke="#c9443f" stroke-width="6"/></g>';
const HOUSE = '<rect x="1140" y="432" width="170" height="160" fill="#f6d9a8"/>' + beams("M1144,436V590M1140,436H1310M1140,514H1310M1144,436L1184,514") + tiles(1140, 326, 170, 108, "wmRoof") + win(1190, 452, 54, 46, true) + win(1206, 530, 46, 42);
const MILL = '<ellipse cx="945" cy="590" rx="330" ry="78" fill="url(#wmMound)"/><path d="M868,556L894,238H996L1022,556Q945,572 868,556Z" fill="url(#wmTower)" stroke="#8f8574" stroke-width="3"/><path d="M892,300q20,6 34,2M960,350q20,5 40,0M884,410q16,5 30,2M968,446q18,6 34,0M878,500q14,4 24,1" stroke="#b5ab9a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M866,540Q945,556 1024,540L1026,562Q945,578 864,562Z" fill="#a49a88"/>' +
  win(926, 306, 38, 40) + win(926, 386, 38, 40) + '<path d="M916,560V482Q945,454 974,482V560Q945,568 916,560Z" fill="url(#wmWood)" stroke="#4e321c" stroke-width="4"/><path d="M931,478V562M945,470V564M959,478V562" stroke="#4e321c" stroke-width="2.500" opacity=".6"/><circle cx="966" cy="522" r="4" fill="#f0c86a"/><path d="M1000,470h14v10" fill="none" stroke="#4e321c" stroke-width="5" stroke-linecap="round"/>' +
  '<path d="M882,242Q884,164 945,160Q1006,164 1008,242Q945,256 882,242Z" fill="url(#wmCap)" stroke="#6b2a20" stroke-width="3"/><path d="M905,236Q908,184 940,166M945,246V160M985,236Q982,184 950,166" fill="none" stroke="#6b2a20" stroke-width="2.500" opacity=".5"/>';
const tree = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-9,4V-80H9V4Z" fill="#7a5232"/><g fill="#6faa4e"><circle cx="-30" cy="-96" r="36"/><circle cx="28" cy="-100" r="38"/><circle cy="-134" r="42"/></g><g fill="#8cc265"><circle cx="-26" cy="-108" r="20"/><circle cx="6" cy="-146" r="24"/></g></g>';

/* ---- the party ---- */

const LAMPS = [[96, 176], [250, 214], [412, 226], [574, 212], [738, 176], [1130, 214], [1240, 184]];
const string = (a, b) => { let o = ""; for (let i = 0; i < a.length - 1; i++) { const [x, y] = a[i], [u, v] = a[i + 1]; for (let k = 0; k < 5; k++) { const p = (k + .5) / 5, s = Math.sin(p * Math.PI) * b; o += '<path transform="translate(' + n1(x + (u - x) * p) + "," + n1(y + (v - y) * p + s) + ')" d="M-10,0H10L0,22Z" fill="' + ["#e2574c", "#f4b63f", "#4f9dc4", "#fffaf0", "#7fb455"][(i * 2 + k) % 5] + '"/>'; } } return o; };
const cable = (a, b) => "M" + a[0].join(",") + a.slice(1).map(([u, v], i) => "Q" + n1((a[i][0] + u) / 2) + "," + n1((a[i][1] + v) / 2 + b * 2) + " " + u + "," + v).join("");
const HANG = [[40, 150], [330, 210], [600, 196], [830, 120]], HANG2 = [[1060, 170], [1200, 200], [1330, 150]];
const candle = (x, y) => '<path d="M' + x + "," + y + 'v-20" stroke="#fffaf0" stroke-width="6"/><circle cx="' + x + '" cy="' + (y - 28) + '" r="14" fill="url(#wmGlow)"/><path d="M' + x + "," + (y - 36) + "q6,8 0,14q-6,-6 0,-14Z" + '" fill="#ffb03a"/>';
/** The enormous cake, standing on 0,0. */
export const CAKEART = '<ellipse cy="2" rx="150" ry="13" fill="#fffdf6" stroke="#c9b48e" stroke-width="3"/>' + [[126, 0, 74, "#f6d9a0"], [90, -74, 62, "#fbe7c2"], [54, -136, 50, "#f6d9a0"]].map(([w, y, h, c], i) => '<path d="M' + -w + "," + y + "V" + (y - h) + "H" + w + "V" + y + "Q0," + (y + 14) + " " + -w + "," + y + 'Z" fill="' + c + '" stroke="#b98448" stroke-width="3"/><path d="M' + -w + "," + (y - h) + "Q0," + (y - h - 16) + " " + w + "," + (y - h) + "V" + (y - h + 14) + [5, 4, 3, 2, 1, 0].map((k) => "q" + n1(-w / 6) + "," + (k % 2 ? 22 : 12) + " " + n1(-w / 3) + ",0").join("") + 'Z" fill="' + (i === 1 ? "#fff6e6" : "#e9788a") + '"/>' + Array.from({ length: 5 - i }, (_, k) => '<circle cx="' + n1((k - (4 - i) / 2) * w * .42) + '" cy="' + (y - h * .3) + '" r="8" fill="#c9303c"/>').join("")).join("") +
  candle(-34, -188) + candle(0, -192) + candle(34, -188);
const FEST = '<g data-s="wmTable"><ellipse cx="' + CAKE[0] + '" cy="640" rx="210" ry="12" fill="url(#wmShade)"/><path d="M' + (CAKE[0] - 180) + ",552V636M" + (CAKE[0] + 180) + ',552V636" stroke="#6d4526" stroke-width="13"/><path d="M' + (CAKE[0] - 200) + ",542H" + (CAKE[0] + 200) + "V580" + "q-20,24 -40,0t-40,0t-40,0t-40,0t-40,0t-40,0t-40,0t-40,0t-40,0t-40,0Z" + '" fill="#fffaf0" stroke="#d8c7a0" stroke-width="3"/><path d="M' + (CAKE[0] - 198) + ",562H" + (CAKE[0] + 198) + '" stroke="#e2574c" stroke-width="5"/><g transform="translate(' + CAKE + ')">' + CAKEART + '</g></g>' +
  '<g data-s="wmHung"><path d="' + cable(HANG, 26) + cable(HANG2, 22) + '" fill="none" stroke="#4e321c" stroke-width="3"/>' + string(HANG, 26) + string(HANG2, 22) + '</g>';
const LANTERNS = '<g data-s="wmLanterns">' + LAMPS.map(([x, y], i) => '<g data-lamp="' + i + '" transform="translate(' + x + "," + y + ')"><circle cy="24" r="74" fill="url(#wmGlow)"/><path d="M0,-10V4" stroke="#4e321c" stroke-width="3"/><ellipse cy="26" rx="21" ry="24" fill="' + ["#ffb14a", "#ff8a5c", "#ffd45e"][i % 3] + '"/><path d="M0,3V49M-12,8Q-18,26 -12,44M12,8Q18,26 12,44" stroke="#00000030" stroke-width="2" fill="none"/><path d="M-9,3H9M-9,49H9" stroke="#7a3a24" stroke-width="5" stroke-linecap="round"/></g>').join("") + '</g>';

const VILLAGE = '<rect x="-20" y="-20" width="1320" height="760" fill="url(#wmDay)"/><g data-s="wmSunny"><circle cx="1130" cy="96" r="150" fill="url(#wmSun)"/></g><g data-s="wmClouds">' + cloud(180, 110, 1) + cloud(560, 70, .8) + cloud(1330, 150, .9) + cloud(-240, 170, .8) + '</g>' +
  '<path d="M120,460L330,176L420,268L480,226L680,460Z" fill="#8fa9bf"/><path d="M330,176L420,268L396,284L366,262L340,290L312,262L276,286L258,274Z" fill="#fff"/><path d="M-20,430Q160,350 380,410T820,390T1300,420V600H-20Z" fill="url(#wmHill1)"/><path d="M-20,490Q240,430 520,480T1300,470V640H-20Z" fill="url(#wmHill2)"/>' + tree(660, 500, .62) + tree(712, 516, .8) + tree(1088, 508, .6) + MILL + BAKERY + TAILOR + HOUSE +
  '<path d="M-20,596Q640,580 1300,596V740H-20Z" fill="url(#wmSquare)"/><path d="M-20,600Q640,584 1300,600V740H-20Z" fill="url(#wmCobble)"/><path d="M-20,598Q640,582 1300,598" fill="none" stroke="#8a6a48" stroke-width="3" opacity=".5"/>';
const LINEART = '<g data-s="wmLine"><path d="M' + LINE[0] + ",656V" + (LINE[2] - 14) + "M" + LINE[1] + ",656V" + (LINE[2] - 14) + '" stroke="#7a4e2c" stroke-width="12" stroke-linecap="round"/><path d="M' + (LINE[0] - 24) + "," + LINE[2] + "h48M" + (LINE[1] - 24) + "," + LINE[2] + 'h48" stroke="#7a4e2c" stroke-width="8" stroke-linecap="round"/><path d="M' + LINE[0] + "," + LINE[2] + "Q" + (LINE[0] + LINE[1]) / 2 + "," + (LINE[2] + 40) + " " + LINE[1] + "," + LINE[2] + '" fill="none" stroke="#fffaf0" stroke-width="4"/></g>';
/** The height of the washing line at x. */
export const lineY = (x) => { const p = (x - LINE[0]) / (LINE[1] - LINE[0]); return LINE[2] + 80 * p * (1 - p); };

/* ---- inside the mill ---- */

const cog = (r, teeth) => { let o = ""; for (let i = 0; i < teeth; i++) o += '<rect x="-8" y="' + -(r + 16) + '" width="16" height="24" rx="3" fill="#8a5a30" stroke="#4e321c" stroke-width="2.500" transform="rotate(' + n1(i * 360 / teeth) + ')"/>'; return o + '<circle r="' + r + '" fill="none" stroke="#4e321c" stroke-width="34"/><circle r="' + r + '" fill="none" stroke="#b07a45" stroke-width="28"/><path d="M' + -r + ",0H" + r + "M0," + -r + "V" + r + '" stroke="#4e321c" stroke-width="26"/><path d="M' + -r + ",0H" + r + "M0," + -r + "V" + r + '" stroke="#a9713f" stroke-width="20"/><circle r="26" fill="#6d4526" stroke="#4e321c" stroke-width="4"/>'; };
const sack = (x, y, s, text) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><ellipse cx="4" cy="2" rx="62" ry="10" fill="url(#wmShade)"/><path d="M-46,-104C-62,-60 -62,-14 -50,0H50C62,-14 62,-60 46,-104Q0,-92 -46,-104Z" fill="url(#wmSack)" stroke="#8f7448" stroke-width="3"/><path d="M-46,-104Q-58,-124 -36,-126Q0,-116 36,-126Q58,-124 46,-104Q0,-92 -46,-104Z" fill="#e2cfa4" stroke="#8f7448" stroke-width="3"/>' + (text ? '<text y="-38" font-size="27" text-anchor="middle" fill="#7a5a30" ' + FONT + '>' + text + '</text>' : "") + '</g>';
let planks = ""; for (let x = 0; x <= 1280; x += 80) planks += "M" + x + ",-20V600";
const WEB = '<g data-s="wmWeb" fill="none" stroke="#fff" stroke-width="2.500" opacity=".85"><path d="M0,0L104,8M0,0L88,56M0,0L50,92M0,0L4,108M34,3Q36,18 29,19Q26,32 17,31Q12,40 1,36M66,5Q66,32 56,36Q48,58 32,58Q20,72 3,70M94,7Q92,46 80,51Q66,80 46,84Q26,102 4,98"/><circle cx="62" cy="112" r="7" fill="#2b2320" stroke="none"/><path d="M62,106V44" /></g>';
const POSTER = '<g transform="translate(1086,196) rotate(2)"><rect x="-92" y="-128" width="184" height="256" fill="#1d120a" opacity=".25" transform="translate(6,8)"/><rect x="-92" y="-128" width="184" height="256" fill="#fff6dc" stroke="#c9a86a" stroke-width="3"/><path d="M-92,-128H92V-74H-92Z" fill="#e2574c"/><text y="-90" font-size="32" text-anchor="middle" fill="#fff" ' + FONT + '>Dorffest</text><g transform="translate(0,56) scale(.56)">' + CAKEART + '</g><text y="104" font-size="29" text-anchor="middle" fill="#7a3322" ' + FONT + '>am Samstag</text><circle cx="0" cy="-120" r="6" fill="#3f6fa8"/></g>';
const INSIDE = '<rect x="-20" y="-20" width="1320" height="760" fill="url(#wmPlank)"/><path d="' + planks + '" stroke="#5d3d23" stroke-width="4" opacity=".45"/><path d="M-20,40H1300V66H-20Z" fill="#6d4526"/><path d="M-20,42H1300" stroke="#c99a62" stroke-width="3"/>' +
  '<g transform="translate(150,250)"><rect x="-76" y="-92" width="152" height="176" rx="6" fill="#fffaf0" stroke="#6d4526" stroke-width="6"/><rect x="-64" y="-80" width="128" height="152" fill="url(#wmDay)"/><path d="M-64,36Q0,14 64,40V72H-64Z" fill="#8cc265"/><path d="M0,-80V72M-64,-6H64" stroke="#fffaf0" stroke-width="7"/><path d="M-86,84H86V98H-86Z" fill="#6d4526"/></g>' + POSTER +
  '<path d="M-20,628H1300V740H-20Z" fill="url(#wmBoard)"/><path d="M-20,630H1300M-20,668H1300M-20,708H1300" stroke="#3f2816" stroke-width="4" opacity=".5"/>' +
  // the shaft, the cogwheel and the millstones under it
  '<path d="M626,-20H674V470H626Z" fill="url(#wmWood)" stroke="#4e321c" stroke-width="3"/><path d="M642,-20V470" stroke="#d9a86c" stroke-width="5" opacity=".6"/><g data-s="wmCog" transform="translate(650,170)">' + cog(112, 18) + '</g><ellipse cx="650" cy="632" rx="190" ry="14" fill="url(#wmShade)"/>' +
  '<path d="M506,560H794V632H506Z" fill="url(#wmWood)" stroke="#4e321c" stroke-width="4"/><path d="M540,564V630M650,564V630M760,564V630" stroke="#4e321c" stroke-width="3" opacity=".5"/><path d="M516,524H784V562H516Z" fill="url(#wmStone)" stroke="#6f6b64" stroke-width="4"/><g data-s="wmStones"><path d="M524,476H776V520H524Z" fill="url(#wmStone)" stroke="#6f6b64" stroke-width="4"/><path d="M560,480V516M620,480V516M680,480V516M740,480V516" stroke="#8d8982" stroke-width="4"/></g><path d="M600,476L584,420H716L700,476Z" fill="#a9713f" stroke="#4e321c" stroke-width="4"/>' +
  '<path d="M784,540L842,566V584L784,562Z" fill="#a9713f" stroke="#4e321c" stroke-width="3"/><g data-s="wmFlour"><path d="M838,572Q850,590 848,646" fill="none" stroke="#fffdf6" stroke-width="13" stroke-linecap="round" stroke-dasharray="26 7"/><g fill="#fffdf6" opacity=".55"><circle cx="820" cy="610" r="22"/><circle cx="876" cy="604" r="26"/><circle cx="848" cy="586" r="18"/></g></g>' + '<g transform="translate(524,478) scale(-1,1) translate(-250,0) scale(.01)"></g><g transform="translate(784,424)">' + WEB + '</g>';
const SACKS = sack(852, 720, .74) + sack(1210, 700, .95, "MEHL") + '<g data-s="wmFull"><path d="M818,642Q852,608 886,642Z" fill="#fffdf6"/></g>';

/* ---- the bedroom ---- */

export const SILL = [862, 404];
const ROOM = '<rect x="-20" y="-20" width="1320" height="760" fill="url(#wmRoomWall)"/><g fill="#8fa0d6" opacity=".25">' + Array.from({ length: 60 }, (_, i) => '<path transform="translate(' + (i % 12 * 112 + (Math.floor(i / 12) % 2) * 56) + "," + (30 + Math.floor(i / 12) * 104) + ')" d="M0,-11L3,-3L11,0L3,3L0,11L-3,3L-11,0L-3,-3Z"/>').join("") + '</g><path d="M-20,584H1300V640H-20Z" fill="#31406f"/><path d="M-20,632H1300V740H-20Z" fill="#4e4568"/><path d="M-20,634H1300M-20,676H1300" stroke="#2b2747" stroke-width="4" opacity=".6"/>' +
  '<g transform="translate(570,0)"><rect x="0" y="116" width="300" height="300" fill="url(#wmNight)"/>' + stars(37, 290, 170, 26) + moon(222, 178, 25) + '<path d="M0,356Q90,330 170,352T300,344V416H0Z" fill="#1c2a56"/><g transform="translate(96,356)"><path d="M-22,0L-14,-78H14L22,0Z" fill="#46568e"/><path d="M-17,-76Q0,-104 17,-76Z" fill="#33427a"/><rect x="-5" y="-46" width="10" height="12" fill="#ffd67e"/><g data-s="wmTiny" transform="translate(0,-82)"><path d="M0,-52V52M-52,0H52" stroke="#a9b6e0" stroke-width="5"/><path d="M4,-50h10v32h-10ZM-14,50h10v-32h-10ZM50,4v10h-32v-10ZM-50,-14v10h32v-10Z" fill="#a9b6e0" opacity=".7"/></g></g></g>' +
  // the open window: frame, the two wings, sill, curtains
  '<path d="M570,116H870V416H570Z" fill="none" stroke="#fffaf0" stroke-width="16"/><path d="M570,116L498,92V440L570,416ZM870,116L942,92V440L870,416Z" fill="#9db4e6" opacity=".35"/><path d="M570,116L498,92V440L570,416M870,116L942,92V440L870,416M498,266L570,266M942,266L870,266" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M540,414H900V432H540Z" fill="#fffaf0"/><path d="M540,432H900V440H540Z" fill="#232c56" opacity=".5"/><path d="M588,420L520,632H924L852,420Z" fill="#bcd0ff" opacity=".12"/>' +
  '<path d="M446,70H994" stroke="#8a5a34" stroke-width="11" stroke-linecap="round"/><path data-s="wmCurtL" fill="#f0b95c"/><path data-s="wmCurtR" fill="#f0b95c"/>' +
  // the bed
  '<g transform="translate(0,20)"><path d="M20,330H56V640H20Z" fill="url(#wmWood)" stroke="#3f2816" stroke-width="3"/><path d="M50,500H350V600H50Z" fill="url(#wmWood)" stroke="#3f2816" stroke-width="3"/><path d="M50,470Q200,452 350,476V540H50Z" fill="#e9edff"/><path d="M130,470Q240,436 356,470V566Q240,580 130,566Z" fill="url(#wmQuilt)"/><path d="M130,500Q240,484 356,502M190,456V572M250,450V576M306,456V572" stroke="#ffd9a0" stroke-width="4" opacity=".6"/><rect x="58" y="432" width="84" height="48" rx="20" fill="#fffdf6" stroke="#b8c0e0" stroke-width="3"/><path d="M340,440H366V640H340Z" fill="url(#wmWood)" stroke="#3f2816" stroke-width="3"/></g><circle cx="1090" cy="380" r="170" fill="url(#wmGlow)"/><path d="M1020,520H1160V640H1020Z" fill="url(#wmWood)" stroke="#3f2816" stroke-width="3"/><path d="M1034,560H1146" stroke="#3f2816" stroke-width="3"/><circle cx="1090" cy="548" r="5" fill="#f0c86a"/><path d="M1084,518V430H1096V518Z" fill="#fffaf0"/><path d="M1050,440L1066,370H1114L1130,440Z" fill="#ffd45e"/><path d="M1066,518H1114" stroke="#fffaf0" stroke-width="10" stroke-linecap="round"/>';

/* ---- the way up ---- */

const WAY = (() => {
  const r = random(71); let far = "", near = "", grass = "", ground = "M-700,900V640";
  for (let x = -600; x <= TOPX + 1500; x += 60) ground += "L" + x + "," + n1(wayY(x));
  ground += "V900Z";
  for (let x = 1240; x < 2700; x += 62) far += fir(x + r() * 30, wayY(x) + 4, 1.1 + r() * .5, "#23386a", "#1b2c58");
  for (let x = 1300; x < 2640; x += 150) near += fir(x + r() * 50, wayY(x) + 10, 1.5 + r() * .5, "#2c4a72", "#223b62");
  for (let x = -500; x < TOPX + 1300; x += 34) { const y = wayY(x), h = 8 + r() * 12; grass += "M" + n1(x) + "," + n1(y + 4) + "q-2,-" + n1(h) + " -7,-" + n1(h + 4) + "M" + n1(x + 5) + "," + n1(y + 4) + "q2,-" + n1(h) + " 7,-" + n1(h + 2); }
  let fence = ""; for (let x = 60; x < 1160; x += 110) fence += "M" + x + ",640V560"; fence += "M10,582H1190M10,612H1190";
  let flowers = ""; for (let i = 0; i < 26; i++) flowers += '<circle cx="' + n1(-100 + r() * 1300) + '" cy="' + n1(654 + r() * 50) + '" r="' + n1(4 + r() * 3) + '" fill="' + ["#cfd9ff", "#f2d9ff", "#ffe9b0"][i % 3] + '"/>';
  const sheep = (x, y) => '<g transform="translate(' + x + "," + y + ')"><ellipse cy="2" rx="60" ry="8" fill="#0c1430" opacity=".35"/><path d="M-46,-4C-66,-16 -56,-42 -38,-42C-34,-60 -8,-62 0,-52C14,-64 38,-54 38,-40C56,-38 58,-10 42,-4Z" fill="#e8ecff"/><path d="M36,-34C56,-40 72,-26 66,-12C60,-2 42,-4 36,-14Z" fill="#5a5f86"/><path d="M50,-22q5,5 10,0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38,-32q-12,2 -12,12" stroke="#5a5f86" stroke-width="8" stroke-linecap="round" fill="none"/></g>';
  const rock = (x, s) => '<g transform="translate(' + x + "," + n1(wayY(x) + 6) + ") scale(" + s + ')"><path d="M-60,0L-48,-40L-14,-62L26,-50L56,-18L62,0Z" fill="url(#wmRockN)"/><path d="M-48,-40L-14,-62L26,-50L4,-34Z" fill="#b9c5e6" opacity=".7"/></g>';
  return '<g>' + far + '</g><path d="' + fence + '" stroke="#39487c" stroke-width="9" stroke-linecap="round"/><path d="' + ground + '" fill="url(#wmDusk)"/><path d="' + ground + '" fill="none" stroke="#86a3c8" stroke-width="6" opacity=".7"/><path d="' + grass + '" stroke="#6f90b4" stroke-width="3.500" fill="none" stroke-linecap="round"/>' + flowers + near + sheep(420, 652) + sheep(760, 660) + rock(2900, 1) + rock(3240, .8) + rock(3560, 1.2) + rock(TOPX + 40, .7) + rock(TOPX + 1010, 1.3) + rock(TOPX + 1100, .8);
})();

export const SKIES = '<g data-s="wmHigh"><rect width="1280" height="720" fill="url(#wmNight)"/>' + stars(53, 1280, 480, 90) + '<g data-s="wmBigMoon">' + moon(0, 0, 128) + '</g><g data-s="wmRange"><path d="M-300,560L60,420L260,500L520,380L760,510L1040,410L1330,520L1600,430L1900,560V900H-300Z" fill="#2a3b72"/><path d="M-300,620Q200,540 700,610T1900,590V900H-300Z" fill="#233263"/><g fill="#ffd67e"><circle cx="420" cy="618" r="4"/><circle cx="446" cy="626" r="4"/><circle cx="470" cy="614" r="4"/><circle cx="500" cy="628" r="4"/></g></g></g>';
const place = (key, what) => '<g data-s="wm_' + key + '">' + what + '</g>';
export const BACK = place("village", VILLAGE + '<g data-s="wmSailsAt" transform="translate(' + HUB + ')"><g data-s="wmSails">' + SAILS + '</g></g><g data-s="wmDark"><rect x="-20" y="-20" width="1320" height="760" fill="#121d4c" opacity=".66"/>' + stars(29, 1280, 200, 50) + moon(660, 92, 34) + lit.join("") + '</g><g data-s="wmFest">' + FEST + '</g>' + LANTERNS + LINEART) + place("inside", INSIDE) + place("room", ROOM) + place("way", WAY);
export const FRONT = place("insideF", SACKS);

export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; }, lamps = [...n.wmLanterns.children];
  return (time, { place: at, turn = 0, night = 0, fest = 0, flour = 0, line = 0, moonX = 900, moonY = 250, moonS = 1, far = 0, drift = 0 }) => {
    const t = calm ? 0 : time;
    ["village", "inside", "room", "way"].forEach((k) => show("wm_" + k, k === at)); show("wm_insideF", at === "inside"); show("wmHigh", at === "way");
    if (at === "village") {
      n.wmSails.setAttribute("transform", "rotate(" + n1(turn % 360) + ")"); n.wmClouds.setAttribute("transform", "translate(" + n1(drift) + ",0)");
      show("wmDark", night > .01); n.wmDark.setAttribute("opacity", night.toFixed(2)); show("wmLanterns", fest > .01 && night > .3); show("wmFest", fest > .01); show("wmHung", fest > .4); show("wmLine", !!line);
      lamps.forEach((g, i) => { g.setAttribute("transform", "translate(" + LAMPS[i] + ") rotate(" + n1(Math.sin(t * 1.7 + i) * 5) + ")"); });
    } else if (at === "inside") {
      n.wmCog.setAttribute("transform", "translate(650,170) rotate(" + n1(turn % 360) + ")"); n.wmStones.setAttribute("transform", "translate(" + n1(Math.sin(turn * .12) * 4 * flour) + ",0)");
      show("wmFlour", flour > .01); show("wmFull", flour > .01); show("wmWeb", flour <= .01); n.wmFlour.setAttribute("opacity", flour.toFixed(2)); n.wmFlour.firstChild.setAttribute("stroke-dashoffset", n1(-t * 160 % 33));
    } else if (at === "room") {
      const w = Math.sin(t * 1.4) * 9; n.wmTiny.setAttribute("transform", "translate(0,-82) rotate(" + n1(turn % 360) + ")");
      n.wmCurtL.setAttribute("d", "M462,72H566Q" + n1(560 + w) + ",250 " + n1(500 + w) + ",470H456Q470,260 462,72Z"); n.wmCurtR.setAttribute("d", "M978,72H874Q" + n1(880 + w) + ",250 " + n1(944 + w) + ",470H988Q972,260 978,72Z");
    } else { n.wmBigMoon.setAttribute("transform", "translate(" + n1(moonX) + "," + n1(moonY) + ") scale(" + moonS.toFixed(3) + ")"); n.wmRange.setAttribute("transform", "translate(" + n1(-far * .06) + "," + n1(Math.max(0, far - 2500) * .1) + ")"); }
  };
}
