/*
 * A bicycle workshop in winter: a board full of tools, a bicycle on its stand in the middle, the
 * shop door with the snowy street on the right, a workbench in front with an old desk telephone.
 *
 * Draw order: PAINT inside <defs>, ROOM, the people's backs, BENCH, things and arms, GLOW.
 * People stand as in the kitchen: neck at y 225, about x 400 and 890. Things stand on the bench at
 * about y 512, x 180 to 1060; a hand rests at [24, 256] and [126, 240], with the telephone at x 632. The bicycle's front wheel is
 * at WHEEL (its top is 74 higher). PHONE stands on 0,0, its receiver lies at 0,-66 (HANDSET, drawn
 * lying down round its own middle). `alive(nodes, calm)` returns at(t, { spin: degrees of the front
 * wheel, ring 0..1 the telephone }). Ids start with "bs".
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l, box) => '<radialGradient id="' + id + '" ' + (box || "") + '>' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

export const WHEEL = [735, 402];

export const PAINT =
  fade("bsWall", [[0, "#c9ab86"], [.45, "#ecd9b6"], [1, "#c7a67c"]]) + fade("bsPanel", [[0, "#7c9a92"], [1, "#56736d"]]) + fade("bsBoard", [[0, "#3d5f6c"], [1, "#2a4450"]]) + fade("bsWood", [[0, "#d09a60"], [.5, "#b47c45"], [1, "#84552e"]]) +
  fade("bsTop", [[0, "#dfb27a"], [1, "#b47f4a"]]) + fade("bsFront", [[0, "#8a5a34"], [.2, "#70462a"], [1, "#3f2616"]]) + fade("bsSteel", [[0, "#77828c"], [.45, "#f0f4f6"], [1, "#818c95"]], true) + fade("bsSteelV", [[0, "#eef3f5"], [1, "#87929b"]]) +
  fade("bsSky", [[0, "#9fb9d2"], [.7, "#e2e6e6"], [1, "#f8e9cc"]]) + fade("bsSnow", [[0, "#fdfdfd"], [1, "#bccada"]]) + fade("bsDoor", [[0, "#8c3a34"], [.5, "#bb5a48"], [1, "#833430"]], true) + fade("bsGlass", [[0, "#fff", .28], [1, "#fff", 0]]) +
  fade("bsRed", [[0, "#f0705a"], [1, "#a32f2c"]]) + fade("bsTel", [[0, "#e5604c"], [.5, "#c8433a"], [1, "#8a2528"]]) + fade("bsTelDark", [[0, "#b53a34"], [1, "#6f1c20"]]) +
  round("bsWarm", [[0, "#ffe2a0", .6], [1, "#ffcf80", 0]]) + round("bsShadow", [[0, "#1d120a", .5], [1, "#1d120a", 0]]) + round("bsGlow", [[0, "#ffe7b4", .14], [.6, "#ffd08d", .04], [1, "#141827", .42]], 'cx=".5" cy=".38" r=".66"') +
  '<pattern id="bsPegs" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="2" fill="#15262e" opacity=".55"/></pattern><pattern id="bsPlank" width="74" height="300" patternUnits="userSpaceOnUse"><path d="M1,0V300" stroke="#37524c" stroke-width="3" opacity=".6"/><path d="M5,0V300" stroke="#b6d0c6" stroke-width="2" opacity=".35"/></pattern>';

/* ---- the board with the tools ---- */

const at = (x, y, r, what) => '<g transform="translate(' + x + "," + y + ") rotate(" + r + ')">' + what + '</g>';
const spanner = (h) => '<path d="M-15,-6C-18,-20 -8,-26 -7,-24V-10H7V-24C9,-26 18,-20 15,-6Q12,4 6,7V' + (h - 7) + "Q14," + h + " 12," + (h + 11) + "Q0," + (h + 20) + " -12," + (h + 11) + "Q-14," + h + " -6," + (h - 7) + 'V7Q-12,4 -15,-6Z" fill="url(#bsSteelV)" stroke="#47525b" stroke-width="2"/><circle cy="' + (h + 6) + '" r="5" fill="#2a4450"/>';
const driver = (c) => '<path d="M-3,40H3V98L0,104L-3,98Z" fill="url(#bsSteelV)" stroke="#47525b" stroke-width="1.500"/><path d="M-9,0Q0,-8 9,0L11,34Q0,46 -11,34Z" fill="' + c + '" stroke="#0004" stroke-width="2"/><path d="M-4,4V32" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>';
const HAMMER = '<path d="M-6,8H6L9,112Q0,118 -9,112Z" fill="url(#bsWood)" stroke="#5f3c20" stroke-width="2"/><path d="M-30,-12H16Q32,-10 36,4H18Q14,12 6,12H-30Z" fill="url(#bsSteelV)" stroke="#47525b" stroke-width="2.500"/>';
const PLIERS = '<path d="M-6,0C-16,20 -18,60 -12,92M6,0C16,20 18,60 12,92" fill="none" stroke="#d8a02c" stroke-width="10" stroke-linecap="round"/><path d="M-10,4L-7,-26L0,-32L7,-26L10,4Z" fill="url(#bsSteelV)" stroke="#47525b" stroke-width="2"/><circle cy="0" r="5" fill="#47525b"/>';
const CHAIN = '<path d="M-22,0C-40,70 -14,112 0,112S40,70 22,0" fill="none" stroke="#56616a" stroke-width="9"/><path d="M-22,0C-40,70 -14,112 0,112S40,70 22,0" fill="none" stroke="#d5dde1" stroke-width="4" stroke-dasharray="3 7"/><path d="M-26,0H26" stroke="#d5dde1" stroke-width="5" stroke-linecap="round"/>';
const BOARD = '<rect x="36" y="72" width="330" height="300" rx="8" fill="#1d120a" opacity=".28" transform="translate(6,8)"/><rect x="36" y="72" width="330" height="300" rx="8" fill="url(#bsBoard)" stroke="#8a5f3a" stroke-width="10"/><rect x="42" y="78" width="318" height="288" fill="url(#bsPegs)"/>' +
  at(80, 122, 0, spanner(96)) + at(122, 124, 0, spanner(76)) + at(160, 126, 0, spanner(58)) + at(216, 112, 0, HAMMER) + at(284, 138, 0, PLIERS) + at(74, 262, 0, driver("#d9573f")) + at(108, 262, 0, driver("#e0a83a")) + at(142, 262, 0, driver("#4f93a8")) + at(206, 254, 0, CHAIN) + at(290, 262, 0, driver("#6aa05a"));

/* ---- two tyres and a sign over the bicycle ---- */

const tyre = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2b2a2e" stroke-width="13"/><circle cx="' + x + '" cy="' + y + '" r="' + (r + 2) + '" fill="none" stroke="#6d6a70" stroke-width="2.500" stroke-dasharray="4 6"/><circle cx="' + x + '" cy="' + y + '" r="' + (r - 6) + '" fill="none" stroke="' + c + '" stroke-width="3"/>';
const SIGN = '<path d="M498,-10V34M782,-10V34" stroke="#4a3420" stroke-width="5"/><rect x="462" y="30" width="356" height="64" rx="10" fill="#1d120a" opacity=".25" transform="translate(4,6)"/><rect x="462" y="30" width="356" height="64" rx="10" fill="#2f5d6a" stroke="#f3dfae" stroke-width="5"/><text x="640" y="74" font-size="34" text-anchor="middle" fill="#fff3d0" ' + FONT + '>Fahrradwerkstatt</text>';

/* ---- the shop door and the street ---- */

const roof = (x, y, w, h, wall) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + wall + '"/><path d="M' + (x - 7) + "," + y + "L" + (x + w / 2) + "," + (y - 52) + "L" + (x + w + 7) + "," + y + 'Z" fill="url(#bsSnow)"/>' + [[.18, 14], [.6, 14], [.18, 60], [.6, 60]].map(([a, b]) => '<rect x="' + n1(x + w * a) + '" y="' + (y + b) + '" width="' + n1(w * .2) + '" height="26" fill="#ffe3a0" opacity=".9"/>').join("");
const FALL = 440;
const flakes = (() => { const r = random(31); let o = ""; for (let i = 0; i < 54; i++) o += '<circle cx="' + n1(1000 + r() * 250) + '" cy="' + n1(r() * FALL) + '" r="' + n1(1.3 + r() * 1.7) + '"/>'; return '<g>' + o + '</g><g transform="translate(0,' + -FALL + ')">' + o + '</g>'; })();
const DOOR = '<rect x="990" y="62" width="268" height="600" fill="#5b2a24"/><rect x="1002" y="74" width="244" height="600" fill="url(#bsDoor)"/><clipPath id="bsPane"><rect x="1030" y="104" width="188" height="344" rx="8"/></clipPath><g clip-path="url(#bsPane)"><rect x="1020" y="90" width="210" height="370" fill="url(#bsSky)"/>' + roof(1024, 262, 84, 190, "#c08a6c") + roof(1122, 244, 92, 200, "#a9b59c") + '<path d="M1020,402Q1120,388 1230,404V460H1020Z" fill="url(#bsSnow)"/><path d="M1110,404V306" stroke="#3b3f48" stroke-width="5"/><path d="M1100,306h20l-4,-24h-12z" fill="#ffe7a0" stroke="#3b3f48" stroke-width="3"/><g data-s="bsFlakes" fill="#fff">' + flakes + '</g><path d="M1040,448L1130,104H1176L1090,448Z" fill="url(#bsGlass)"/></g><rect x="1030" y="104" width="188" height="344" rx="8" fill="none" stroke="#5b2a24" stroke-width="7"/><path d="M1034,446V108H1214" fill="none" stroke="#e58a72" stroke-width="2.500" opacity=".7"/><rect x="1030" y="476" width="188" height="150" rx="6" fill="none" stroke="#5b2a24" stroke-width="5"/><path d="M1020,462v46M1020,476h-20" stroke="#f0cd7a" stroke-width="9" stroke-linecap="round"/>' +
  '<path d="M1150,74q0,-20 -18,-20" fill="none" stroke="#4a3420" stroke-width="5"/><path d="M1116,58q2,-20 16,-20t16,20l6,10h-44z" fill="#e7bd55" stroke="#8a6420" stroke-width="2.500"/><circle cx="1132" cy="72" r="5" fill="#8a6420"/>';

/* ---- the bicycle: hubs at -90 and 90, tyres 74 round ---- */

const spokes = (() => { let d = ""; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7, b = a + (i % 2 ? .24 : -.24); d += "M" + n1(Math.cos(a) * 7) + "," + n1(Math.sin(a) * 7) + "L" + n1(Math.cos(b) * 62) + "," + n1(Math.sin(b) * 62); } return d; })();
const wheel = (key, x) => '<g transform="translate(' + x + ',0)"><circle r="69" fill="none" stroke="#29282c" stroke-width="10"/><circle r="62" fill="none" stroke="#dbe2e5" stroke-width="4.500"/><g data-s="' + key + '"><path d="' + spokes + '" stroke="#b9c4ca" stroke-width="1.800"/><rect x="-4" y="-52" width="8" height="15" rx="3" fill="#ffb93a"/><path d="M0,58V66" stroke="#29282c" stroke-width="4"/></g><circle r="8" fill="url(#bsSteelV)" stroke="#4a555d" stroke-width="2"/></g>';
const BIKE = '<g transform="translate(645,402)"><ellipse cx="6" cy="240" rx="120" ry="14" fill="url(#bsShadow)"/><path d="M8,-58V240" stroke="#39434c" stroke-width="13"/><path d="M5,-54V236" stroke="#8794a0" stroke-width="3"/><path d="M-50,242L8,214L66,242" fill="none" stroke="#39434c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M8,-52H-26" stroke="#39434c" stroke-width="12" stroke-linecap="round"/>' +
  wheel("bsRear", -90) + wheel("bsFrontWheel", 90) + '<path d="M-152,-50A80,80 0 0 1 -44,-66M42,-64A80,80 0 0 1 152,-50" fill="none" stroke="#2f6f78" stroke-width="7" stroke-linecap="round"/>' +
  '<path d="M-90,0L-36,-84M-90,0L-14,12M90,0L64,-66" fill="none" stroke="#7c1f22" stroke-width="10" stroke-linecap="round"/><path d="M-14,12L-36,-84M-14,12L62,-62M-34,-76L58,-88M56,-98L66,-60" fill="none" stroke="#7c1f22" stroke-width="14" stroke-linecap="round"/><path d="M-90,0L-36,-84M-90,0L-14,12M90,0L64,-66" fill="none" stroke="#e25a48" stroke-width="5.500" stroke-linecap="round"/><path d="M-14,12L-36,-84M-14,12L62,-62M-34,-76L58,-88M56,-98L66,-60" fill="none" stroke="url(#bsRed)" stroke-width="9" stroke-linecap="round"/>' +
  '<path d="M-90,-7L-14,2M-90,7L-14,24" stroke="#4a555d" stroke-width="3" stroke-dasharray="4 2"/><circle cx="-14" cy="12" r="15" fill="url(#bsSteelV)" stroke="#4a555d" stroke-width="2.500"/><circle cx="-14" cy="12" r="7" fill="#4a555d"/><path d="M-14,12L-4,44M-12,46H8" stroke="#4a555d" stroke-width="6" stroke-linecap="round"/><path d="M-38,-86L-42,-104" stroke="url(#bsSteelV)" stroke-width="7"/><path d="M-72,-110Q-58,-118 -40,-112Q-22,-112 -12,-106Q-22,-98 -40,-99Q-62,-94 -72,-110Z" fill="#6b4526" stroke="#3d2412" stroke-width="2.500"/>' +
  '<path d="M56,-98L52,-116" stroke="url(#bsSteelV)" stroke-width="8" stroke-linecap="round"/><path d="M52,-116Q76,-122 70,-106M52,-116Q36,-126 18,-118" fill="none" stroke="#aeb9c0" stroke-width="7" stroke-linecap="round"/><path d="M34,-122L14,-116" stroke="#6b4526" stroke-width="11" stroke-linecap="round"/><path d="M44,-122a9,9 0 0 1 18,0z" fill="#e7bd55" stroke="#8a6420" stroke-width="2"/><path d="M68,-98h16l6,-8v22l-6,-6h-16z" fill="#e6ecef" stroke="#4a555d" stroke-width="2"/></g>';

export const ROOM = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#bsWall)"/><rect x="-80" y="430" width="1440" height="220" fill="url(#bsPanel)"/><rect x="-80" y="430" width="1440" height="220" fill="url(#bsPlank)"/><path d="M-80,424H1360V438H-80Z" fill="url(#bsWood)"/><path d="M-80,425H1360" stroke="#f3cd98" stroke-width="2"/><circle cx="640" cy="120" r="330" fill="url(#bsWarm)"/>' +
  BOARD + SIGN + '<path d="M452,178H540M452,178v10" stroke="#4a3420" stroke-width="7" stroke-linecap="round"/>' + tyre(500, 232, 44, "#d9573f") + tyre(516, 236, 44, "#e9dcc0") +
  '<path d="M778,216H972V228H778Z" fill="url(#bsWood)"/><path d="M800,228v14M950,228v14" stroke="#4d3b2a" stroke-width="6"/>' + [["#d9573f", 806], ["#4f93a8", 848], ["#e0a83a", 930]].map(([c, x]) => '<path d="M' + (x - 14) + ",216V176Q" + (x - 14) + ",170 " + (x - 6) + ",170V158H" + (x + 6) + "V170Q" + (x + 14) + ",170 " + (x + 14) + ',176V216Z" fill="' + c + '" stroke="#0003" stroke-width="2"/><rect x="' + (x - 14) + '" y="186" width="28" height="16" fill="#fff6dc"/>').join("") +
  DOOR + '<path d="M-80,650H1360V790H-80Z" fill="#8f7a62"/>' + BIKE;

export const BENCH = (() => {
  let front = ""; for (let x = 160; x < 1080; x += 230) front += '<rect x="' + x + '" y="570" width="210" height="74" rx="5" fill="none" stroke="#2a180c" stroke-width="4"/><path d="M' + (x + 4) + ",640V574H" + (x + 206) + '" fill="none" stroke="#c48a56" stroke-width="2" opacity=".6"/><path d="M' + (x + 82) + ',606h46" stroke="#d9c08a" stroke-width="8" stroke-linecap="round"/>';
  return '<path d="M140,540H1100V800H140Z" fill="url(#bsFront)"/>' + front + '<path d="M140,538H1100V560H140Z" fill="#1d0f06" opacity=".45"/><path d="M150,486H1090L1130,530H110Z" fill="url(#bsTop)"/><path d="M240,488L212,528M470,488L460,528M700,488L706,528M900,488L926,528" stroke="#8f5f34" stroke-width="2.500" opacity=".6"/><path d="M180,500H400M520,516H690M800,504H1010M300,520H380" stroke="#9c6a3c" stroke-width="2" opacity=".45"/><path d="M150,487H1090" stroke="#ffe4b6" stroke-width="3" opacity=".8"/><path d="M110,530H1130V541Q1130,548 1122,548H118Q110,548 110,541Z" fill="#8a5a32"/><path d="M110,531H1130" stroke="#f3cd98" stroke-width="3"/>' +
    // a tin with screws, an oil can, a cloth
    '<g transform="translate(212,512)"><ellipse cy="2" rx="40" ry="6" fill="url(#bsShadow)"/><path d="M-32,-40H32V-4Q0,6 -32,-4Z" fill="#4f93a8" stroke="#274f5d" stroke-width="2.500"/><ellipse cy="-40" rx="32" ry="7" fill="#2b3a42"/><path d="M-18,-40l4,-12M-4,-40v-15M10,-40l5,-12M20,-41l8,-8" stroke="#dbe2e5" stroke-width="5" stroke-linecap="round"/><path d="M-22,-28V-8" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/></g><g transform="translate(296,514)"><ellipse cy="1" rx="34" ry="5" fill="url(#bsShadow)"/><path d="M-26,0V-26Q-26,-40 0,-42Q26,-40 26,-26V0Z" fill="#e0a83a" stroke="#8a6420" stroke-width="2.500"/><path d="M0,-42L8,-62L44,-80" fill="none" stroke="#8a6420" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16,-28V-8" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/></g>';
})();

/* ---- the telephone ---- */

let keys = ""; for (let i = 0; i < 12; i++) keys += '<rect x="' + (-19 + (i % 3) * 14) + '" y="' + (-43 + Math.floor(i / 3) * 9.500) + '" width="10" height="6.500" rx="2" fill="#fff6e2" stroke="#6f1c20" stroke-width="1"/>';
export const PHONE = '<ellipse cy="2" rx="68" ry="8" fill="url(#bsShadow)"/><path d="M-60,0Q-62,-8 -52,-32L-40,-54H40L52,-32Q62,-8 60,0Z" fill="url(#bsTel)" stroke="#5a1518" stroke-width="3" stroke-linejoin="round"/><path d="M-44,-46L-54,-22" stroke="#ffc4b0" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M-44,-50V-62H-28V-50M28,-50V-62H44V-50" fill="url(#bsTelDark)" stroke="#5a1518" stroke-width="2.500"/>' + keys;
/** The receiver, 124 long, lying down round its middle. */
export const HANDSET = '<path d="M-62,12V-6Q-60,-18 -44,-18H44Q60,-18 62,-6V12H32V2Q30,-3 24,-3H-24Q-30,-3 -32,2V12Z" fill="url(#bsTel)" stroke="#5a1518" stroke-width="3" stroke-linejoin="round"/><path d="M-46,-12H44" stroke="#ffc4b0" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
export const RING = '<g data-s="bsRing" fill="none" stroke="#e0733c" stroke-width="6" stroke-linecap="round"><path d="M-78,-70q-14,20 0,42M-96,-80q-20,30 0,62M78,-70q14,20 0,42M96,-80q20,30 0,62"/></g>';

export const GLOW = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#bsGlow)" style="pointer-events:none"/>';

export function alive(n, calm) {
  return (time, { spin = 0, ring = 0 }) => {
    const t = calm ? 0 : time;
    n.bsFlakes.setAttribute("transform", "translate(" + n1(Math.sin(t * .6) * 8) + "," + n1(90 + (t * 30) % FALL) + ")");
    n.bsFrontWheel.setAttribute("transform", "rotate(" + n1(spin) + ")");
    n.bsRing.style.display = ring > .05 ? "" : "none"; n.bsRing.setAttribute("opacity", Math.min(1, ring).toFixed(2));
  };
}
