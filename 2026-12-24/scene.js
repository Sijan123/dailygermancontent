/*
 * Im falschen Zug.
 *
 * Two strangers in an ICE. The sign over the window says München from the first
 * frame, so anyone who reads it knows before he does.
 */

import { figure, puppet } from "../engine/cast.js";
import { track } from "../engine/timeline.js";

export const gaps = { 1: 2.9, 2: .4, 3: .35, 4: .55, 5: .5, 6: .25, 7: 1.7, 8: .7, 9: .3, 10: .95, 11: .2, 12: .35, 13: .4, 14: .45, 15: .5 };
export const tail = 3.4;
export const extras = [{
  after: 13, clip: "ansage", gap: 1.7, chime: 1.5, who: "Durchsage",
  de: "Meine Damen und Herren, in wenigen Minuten erreichen wir Nürnberg.",
  en: "Ladies and gentlemen, in a few minutes we will be arriving in Nuremberg."
}];
export const ambience = "train";
export const words = [
  ["der Platz", "seat"], ["der Wagen", "coach, carriage"], ["der Koffer", "suitcase"],
  ["die Anzeige", "display, sign"], ["aussteigen", "to get off"], ["peinlich", "embarrassing"],
  ["Das ist nicht Ihr Ernst!", "You can't be serious!"]
];

/* ---- the view ---- */

function random(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
}

const TILE = 1600;
const twice = (s) => s + '<g transform="translate(' + TILE + ',0)">' + s + '</g>';

function hills(base, height, waves, fill) {
  let d = "M0,460";
  for (let x = 0; x <= TILE; x += 20) {
    const a = (x / TILE) * Math.PI * 2;
    d += "L" + x + "," + (base - height * (0.5 + 0.32 * Math.sin(a * waves) + 0.18 * Math.sin(a * (waves * 2 + 1) + 1))).toFixed(1);
  }
  return '<path d="' + d + 'L' + TILE + ',460Z" fill="' + fill + '"/>';
}

/* Trees as clumps of leaves, dark underneath and lit on the sun's side. */
function trees(seed, count, y, size, tone) {
  const r = random(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = 40 + r() * (TILE - 80), s = size * (0.65 + r() * 0.7), yy = y + r() * 10;
    let t = "";
    if (r() > 0.4) {
      t = '<path d="M-3,4L-2,-30H2L4,4Z" fill="#4a382c"/>';
      const clumps = Array.from({ length: 9 }, () => [(r() - .5) * 40, -28 - r() * 42, 9 + r() * 9]);
      [["Dark", 0, 1.12], ["Mid", -1, .9], ["Lit", -4, .5]].forEach(([shade, up, k]) => {
        t += '<g fill="' + tone[shade] + '">' + clumps.map(([a, b, q]) =>
          '<ellipse cx="' + (a + (shade === "Lit" ? 4 : 0)).toFixed(0) + '" cy="' + (b + up).toFixed(0) + '" rx="' + (q * k).toFixed(1) + '" ry="' + (q * k * .82).toFixed(1) + '"/>').join("") + '</g>';
      });
    } else {
      let left = "M0,-86", right = "";
      for (let q = 1; q <= 6; q++) {
        const h = -86 + q * 14, w = q * 4.2;
        left += "L" + (-w) + "," + h + "L" + (-w * .55).toFixed(1) + "," + (h - 3);
        right = "L" + (w * .55).toFixed(1) + "," + (h - 3) + "L" + w + "," + h + right;
      }
      t = '<path d="M-2,4V-10H3V4Z" fill="#40322a"/><path d="' + left + right + 'Z" fill="' + tone.Dark + '"/><path d="M0,-86' + right.split("L").reverse().filter(Boolean).map((q) => "L" + q).join("") + 'L0,-4Z" fill="' + tone.Mid + '" opacity=".75"/>';
    }
    out += '<g transform="translate(' + x.toFixed(0) + "," + yy.toFixed(0) + ") scale(" + s.toFixed(2) + ')">' + t + '</g>';
  }
  return out;
}

/* The edge of a wood a long way off: one ragged line, not a hundred trees. */
function wood(seed, y, height, fill) {
  const r = random(seed);
  let d = "M0," + (y + 30);
  for (let x = 0; x < TILE; x += 9) d += "L" + x + "," + (y - height * (.35 + r() * .5) * (.6 + .4 * Math.sin((x / TILE) * Math.PI * 6))).toFixed(1);
  return '<path d="' + d + "L" + TILE + "," + (y + 30) + 'Z" fill="' + fill + '"/>';
}

function village(x, y) {
  const house = (dx, w, h, wall) => '<rect x="' + dx + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + wall + '"/><rect x="' + dx + '" y="' + (-h) + '" width="' + w * .3 + '" height="' + h + '" fill="#5a4a48" opacity=".22"/>' +
    '<path d="M' + (dx - 4) + "," + (-h) + "L" + (dx + 7) + "," + (-h - 16) + "H" + (dx + w - 7) + "L" + (dx + w + 4) + "," + (-h) + 'Z" fill="#8f4e3d"/><path d="M' + (dx + w * .5) + "," + (-h - 16) + "H" + (dx + w - 7) + "L" + (dx + w + 4) + "," + (-h) + "H" + (dx + w * .6) + 'Z" fill="#b06a50"/>' +
    [.22, .62].map((q) => '<rect x="' + (dx + w * q) + '" y="' + (-h + 8) + '" width="6" height="8" fill="#594d4a"/>').join("");
  return '<g transform="translate(' + x + "," + y + ') scale(.85)">' + house(0, 38, 26, "#dccbb0") + house(46, 32, 31, "#cfb997") +
    '<rect x="88" y="-62" width="17" height="62" fill="#d8cab2"/><rect x="88" y="-62" width="6" height="62" fill="#5a4a48" opacity=".25"/><path d="M85,-62L96.500,-104L108,-62Z" fill="#56646b"/><rect x="95" y="-50" width="5" height="11" rx="2.500" fill="#4d4442"/>' + house(116, 42, 24, "#dccbb0") + '</g>';
}

const cloud = ([x, y, s]) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')">' +
  [[-60, 6, 46, 11], [-22, -2, 44, 17], [22, -4, 48, 15], [64, 5, 44, 10], [4, 7, 92, 10]].map(([a, b, c, d]) =>
    '<ellipse cx="' + a + '" cy="' + b + '" rx="' + c + '" ry="' + d + '" fill="url(#lvCloud)"/>').join("") + '</g>';

const FAR = { Dark: "#5c755c", Mid: "#6f8a66", Lit: "#93a474" }, NEAR = { Dark: "#2f4a33", Mid: "#4a6a3c", Lit: "#8a9a52" };
let furrows = "";
for (let x = 0; x < TILE; x += 40) furrows += "M" + x + ",380L" + (x - 60) + ",460";

const VIEW =
  '<rect x="-60" width="1400" height="460" fill="url(#lvSky)"/>' +
  '<circle cx="820" cy="215" r="230" fill="url(#lvSun)"/><circle cx="820" cy="215" r="24" fill="#fffaf0"/>' +
  '<g data-s="clouds">' + twice([[180, 140, 1.2], [620, 185, .8], [1040, 135, 1.5], [1420, 200, .9]].map(cloud).join("")) + '</g>' +
  '<g data-s="far">' + twice(hills(338, 105, 2, "url(#lvHill1)") + hills(362, 80, 3, "url(#lvHill2)")) + '</g>' +
  '<g data-s="mid">' + twice(hills(388, 80, 3, "url(#lvHill3)") + wood(5, 366, 34, "#6d8468") + village(420, 368) + village(1180, 370) + wood(11, 384, 22, "#5a7355") + trees(7, 9, 382, .5, FAR)) + '</g>' +
  '<rect x="-60" y="290" width="1400" height="110" fill="url(#lvHaze)"/>' +
  '<g data-s="near">' + twice('<rect y="380" width="' + (TILE + 2) + '" height="90" fill="url(#lvField)"/><path d="' + furrows + '" stroke="#7d6b38" stroke-width="3" opacity=".35"/>' + wood(31, 388, 14, "#50683f") + trees(23, 7, 412, 1.2, NEAR)) + '</g>' +
  '<g data-s="pole"><rect x="-30" y="60" width="70" height="400" fill="#4b545b" opacity=".16"/><rect x="0" y="60" width="13" height="400" fill="#4b545b" opacity=".7"/><path d="M6,120H150" stroke="#4b545b" stroke-width="5" opacity=".6"/></g>';

/* ---- the carriage ---- */

function seat(x, dir) {
  return '<g transform="translate(' + x + ',0) scale(' + dir + ',1)">' +
    '<path d="M-90,760C-104,560 -112,400 -96,236C-92,196 -20,186 -2,226C16,300 14,480 30,600L190,612C214,616 214,660 196,664L60,672V760Z" fill="url(#lvSeat)"/>' +
    '<path d="M-90,760C-104,560 -112,400 -96,236C-92,196 -20,186 -2,226C16,300 14,480 30,600L190,612C214,616 214,660 196,664L60,672V760Z" fill="url(#lvWeave)"/>' +
    '<path d="M-10,236C6,320 6,480 20,602L190,614" fill="none" stroke="#7d97a8" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
    '<path d="M-70,344C-62,440 -58,520 -48,610M-28,340C-18,440 -16,520 -6,612" fill="none" stroke="#1a2c3a" stroke-width="3" opacity=".6"/>' +
    '<path d="M-100,250C-96,190 -18,182 2,228C8,262 8,292 8,318C-20,328 -70,332 -102,326Z" fill="url(#lvRest)"/><path d="M-101,318C-70,324 -20,320 8,310" fill="none" stroke="#8d9698" stroke-width="2"/>' +
    '<path d="M20,604L190,614C206,618 208,636 200,646C140,640 80,636 26,632Z" fill="#6f8b9c" opacity=".35"/>' +
    // armrest
    '<path d="M-60,520C-50,508 60,508 82,514C94,518 92,534 80,536L-52,540Z" fill="#23282d"/><path d="M-50,515C-20,510 50,511 78,517" fill="none" stroke="#6d767d" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>';
}

const CARRIAGE =
  '<path fill-rule="evenodd" d="M-80,-60H1360V780H-80ZM282,108Q250,108 250,140V412Q250,444 282,444H998Q1030,444 1030,412V140Q1030,108 998,108Z" fill="url(#lvWall)"/>' +
  '<path d="M-80,-60H1360V64H-80Z" fill="url(#lvCeil)"/><path d="M-80,64H1360" stroke="#8d8779" stroke-width="3"/><path d="M-80,68H1360" stroke="#fff" stroke-width="2" opacity=".5"/>' +
  '<path d="M-80,88H1360" stroke="#fff4d8" stroke-width="5" opacity=".45"/>' +
  '<rect x="243" y="101" width="794" height="350" rx="38" fill="none" stroke="#f3efe5" stroke-width="4"/>' +
  '<rect x="250" y="108" width="780" height="336" rx="32" fill="none" stroke="url(#lvFrame)" stroke-width="13"/>' +
  '<rect x="258" y="116" width="764" height="320" rx="25" fill="none" stroke="#1f2426" stroke-width="4" opacity=".85"/>' +
  '<path d="M330,434L520,118H600L410,434ZM440,434L630,118H650L460,434Z" fill="url(#lvGlass)"/><path d="M258,140Q258,116 283,116H997Q1022,116 1022,140V176Q640,140 258,176Z" fill="#fff" opacity=".07"/>' +
  '<path d="M250,452H1030L1052,474H228Z" fill="#f2ecdd"/><path d="M228,474H1052V480H228Z" fill="#9f9786"/>' +
  '<rect x="-80" y="500" width="1440" height="300" fill="url(#lvPanel)"/><path d="M-80,500H1360" stroke="#847c6c" stroke-width="3"/><path d="M-80,504H1360" stroke="#fff" stroke-width="2" opacity=".4"/>' +
  // seat numbers, and the sign nobody read
  '<g font-family="IBM Plex Sans,sans-serif" font-weight="600" text-anchor="middle">' +
    [[168, 41], [1112, 42]].map(([x, no]) => '<g transform="translate(' + x + ',150)"><rect x="-33" y="-17" width="68" height="40" rx="6" fill="#4b4a45" opacity=".25"/><rect x="-34" y="-20" width="68" height="40" rx="6" fill="#f4f2ec" stroke="#b9b4a7"/><text y="9" font-size="25" fill="#2b3f4e">' + no + '</text></g>').join("") +
    '<g data-s="sign"><rect x="444" y="16" width="400" height="66" rx="8" fill="#2a2620" opacity=".3"/><rect x="440" y="10" width="400" height="66" rx="8" fill="#12171b" stroke="#3d454b" stroke-width="3"/><path d="M448,16H832L800,40H448Z" fill="#fff" opacity=".05"/>' +
      '<text x="508" y="52" font-size="25" fill="#ffb84a">Wagen 7</text><path d="M574,24V62" stroke="#4b4334" stroke-width="3"/>' +
      '<text x="708" y="52" font-size="27" fill="#ffb84a">ICE → München</text></g></g>';

const TABLE =
  '<path d="M612,590H668V780H612Z" fill="url(#lvFrame)"/><path d="M416,612H864L820,650H460Z" fill="#1b1712" opacity=".18"/>' +
  '<path d="M432,556H848L872,592H408Z" fill="url(#lvWood)"/>' +
  '<path d="M430,561C520,557 700,566 850,560M426,567C560,573 690,562 855,569M420,576C530,570 700,582 861,575M415,584C560,589 720,579 866,586" fill="none" stroke="#80562f" stroke-width="1.500" opacity=".5"/>' +
  '<path d="M560,556H730L700,592H500Z" fill="#fff3d6" opacity=".22"/>' +
  '<path d="M408,592H872V606Q872,614 864,614H416Q408,614 408,606Z" fill="#7d5834"/><path d="M408,593.500H872" stroke="#e6c698" stroke-width="2.500"/>' +
  '<ellipse cx="478" cy="578" rx="62" ry="9" fill="url(#lvShadow)"/><ellipse cx="806" cy="580" rx="74" ry="9" fill="url(#lvShadow)"/>';

const CUP =
  '<g transform="translate(736,574)"><ellipse cx="-8" cy="1" rx="44" ry="8" fill="url(#lvShadow)"/><path d="M-21,-46H21L16,0Q0,5 -16,0Z" fill="url(#lvCup)"/><path d="M-19.500,-32H19.500L17.500,-11Q0,-7 -17.500,-11Z" fill="url(#lvSleeve)"/><ellipse cy="-46" rx="21.500" ry="5" fill="#ece7dc"/><ellipse cy="-45.500" rx="18.500" ry="3.800" fill="#3a2015"/><ellipse cx="5" cy="-46" rx="8" ry="1.400" fill="#a87650" opacity=".7"/>' +
  '<path data-s="steam1" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".2"/><path data-s="steam2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".18"/></g>';

const SUITCASE =
  '<g data-s="case"><ellipse cy="6" rx="78" ry="10" fill="url(#lvShadow)"/><path d="M-22,-160V-236H22V-160" fill="none" stroke="#50575c" stroke-width="7" stroke-linejoin="round"/><path d="M-20,-160V-234H20" fill="none" stroke="#b4bcc0" stroke-width="2"/><rect x="-56" y="-162" width="112" height="162" rx="15" fill="url(#lvCase)"/>' +
  [-38, -19, 0, 19, 38].map((x) => '<path d="M' + x + ',-148V-14" stroke="#7a4114" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M' + (x + 4) + ',-148V-14" stroke="#f3b878" stroke-width="2" stroke-linecap="round" opacity=".55"/>').join("") +
  '<path d="M-56,-82H56" stroke="#3b2a1d" stroke-width="3"/><rect x="42" y="-92" width="12" height="20" rx="3" fill="#b9bfc2"/><circle cx="-38" cy="5" r="9" fill="#1f2224"/><circle cx="38" cy="5" r="9" fill="#1f2224"/><circle cx="-38" cy="5" r="3" fill="#8b9296"/><circle cx="38" cy="5" r="3" fill="#8b9296"/></g>';

const phone = (key, tone) =>
  '<g data-s="' + key + '"><rect x="-22" y="-75" width="47" height="86" rx="8" fill="#6a7178"/><rect x="-23" y="-74" width="46" height="84" rx="8" fill="#14181b"/><rect x="-20" y="-71" width="40" height="78" rx="6" fill="#fbfaf7"/><path d="M-20,-52V-65Q-20,-71 -14,-71H14Q20,-71 20,-65V-52Z" fill="' + tone + '"/><path d="M-13,-44H13M-13,-36H6" stroke="#8b919b" stroke-width="3"/><path d="M-11,-26H11V-4H-11Z" fill="#20262c"/><path d="M-6,-21H0V-15H-6ZM3,-13H8V-7H3Z" fill="#fff"/><path d="M-20,-65Q-20,-71 -14,-71H12L-20,-10Z" fill="#fff" opacity=".16"/></g>';

const BOOK =
  '<g data-s="book"><path d="M-64,-54L0,-44L64,-54V16L0,28L-64,16Z" fill="#1f504d"/><path d="M-58,-57C-36,-62 -12,-56 0,-46C12,-56 36,-62 58,-57V10C36,6 12,10 0,21C-12,10 -36,6 -58,10Z" fill="url(#lvPage)"/>' +
    '<path d="M-50,-46C-34,-49 -18,-46 -8,-39M-50,-36C-34,-39 -18,-36 -8,-29M-50,-26C-34,-29 -18,-26 -8,-19M-50,-16C-34,-19 -18,-16 -8,-9M50,-46C34,-49 18,-46 8,-39M50,-36C34,-39 18,-36 8,-29M50,-26C34,-29 18,-26 8,-19" fill="none" stroke="#8d8676" stroke-width="1.600" opacity=".7"/></g>' +
  '<g data-s="bookshut"><path d="M-52,-10H44Q52,-10 52,-4V4H-52Z" fill="#1f504d"/><path d="M-50,-7H46V1H-50Z" fill="#e9e1cd"/><path d="M-50,-4.500H46M-50,-2H46" stroke="#b9ae95" stroke-width=".8"/></g>';

const CHOCOLATE =
  '<g data-s="choc"><ellipse cx="2" cy="5" rx="66" ry="8" fill="url(#lvShadow)"/><path d="M-50,-9L46,-13L54,3L-44,8Z" fill="#3f2015"/><path d="M-50,-9L46,-13L48,-9L-48,-5Z" fill="#7a4a34"/><path d="M-26,-10L-20,7M-2,-11L4,5M22,-12L29,4M-47,0L50,-5" stroke="#22100a" stroke-width="2"/><path d="M8,-14L48,-16L58,4L14,9Z" fill="#65407f"/><path d="M8,-14L48,-16L51,-10L11,-7Z" fill="#8f69a8"/><path d="M8,-14L2,-6L10,-1L4,6L14,9Z" fill="#d9d6de"/></g>';

const fade = (id, stops, box) => '<linearGradient id="' + id + '" ' + (box || 'x1="0" y1="0" x2="0" y2="1"') + '>' + stops.map(([o, col, a]) => '<stop offset="' + o + '" stop-color="' + col + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("") + '</linearGradient>';
const ACROSS = 'x1="0" y1="0" x2="1" y2="0"';
const PAINT =
  fade("lvSky", [[.2, "#6f9fc2"], [.5, "#c3d2d3"], [.72, "#f2d9ae"], [1, "#e9b98a"]]) +
  fade("lvHill1", [[0, "#93a7b3"], [1, "#bcc4bf"]]) + fade("lvHill2", [[0, "#7f988f"], [1, "#a9b69e"]]) + fade("lvHill3", [[0, "#6f8a66"], [1, "#9aa572"]]) +
  fade("lvHaze", [[0, "#ffe5bd", 0], [.6, "#ffe5bd", .38], [1, "#ffe5bd", 0]]) + fade("lvField", [[0, "#c2ae66"], [1, "#8d7c3f"]]) +
  fade("lvWall", [[0, "#cfc8b8"], [.4, "#e2dccd"], [.7, "#c9c1b0"], [1, "#a79f8e"]]) + fade("lvCeil", [[0, "#a39d8f"], [1, "#c9c3b5"]]) + fade("lvPanel", [[0, "#bcb4a3"], [1, "#7f7869"]]) +
  fade("lvFrame", [[0, "#767b7c"], [.5, "#c3c5c2"], [1, "#6d7070"]]) + fade("lvGlass", [[0, "#fff", .16], [1, "#fff", 0]]) +
  fade("lvSeat", [[0, "#182b3a"], [.35, "#2c4a5f"], [.62, "#456a82"], [1, "#2c4a5f"]], ACROSS) + fade("lvRest", [[0, "#8f999b"], [.7, "#d4d9d9"], [1, "#b6bdbd"]], ACROSS) +
  fade("lvWood", [[0, "#b98a57"], [.55, "#d4a873"], [1, "#b58450"]], ACROSS) + fade("lvCup", [[0, "#aaa497"], [.5, "#f8f4ea"], [1, "#d7d0c2"]], ACROSS) + fade("lvSleeve", [[0, "#5d3a24"], [.55, "#a87a50"], [1, "#7d5636"]], ACROSS) +
  fade("lvCase", [[0, "#8d4d1b"], [.6, "#d07f36"], [1, "#a8602a"]], ACROSS) + fade("lvPage", [[0, "#efe7d4"], [.46, "#fdf9ee"], [.5, "#b8ad96"], [.54, "#f7f1e2"], [1, "#e7dec9"]], ACROSS) +
  '<radialGradient id="lvSun"><stop offset="0" stop-color="#fff6dc" stop-opacity=".95"/><stop offset=".25" stop-color="#ffe9b8" stop-opacity=".5"/><stop offset="1" stop-color="#ffdca0" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lvCloud"><stop offset="0" stop-color="#fff8ec" stop-opacity=".8"/><stop offset="1" stop-color="#fff8ec" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lvShadow"><stop offset="0" stop-color="#1d120a" stop-opacity=".5"/><stop offset="1" stop-color="#1d120a" stop-opacity="0"/></radialGradient>' +
  '<pattern id="lvWeave" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M2,2h2M6.500,6.500h2" stroke="#9db4c2" stroke-width="1.300" opacity=".3"/></pattern>';

/* ---- things laid over the picture ---- */

function ticket(x, who, tone, coach) {
  return '<g transform="translate(' + x + ',0)"><rect x="-165" y="-120" width="330" height="240" rx="20" fill="#fffdf8"/><path d="M-165,-68V-100Q-165,-120 -145,-120H145Q165,-120 165,-100V-68Z" fill="' + tone + '"/>' +
    '<text x="-140" y="-85" font-size="26" fill="#fff">' + who + '</text>' +
    '<rect data-s="mark' + coach + '" x="-150" y="-52" width="300" height="70" rx="12" fill="#ffd98a"/>' +
    '<text x="-130" y="-6" font-size="30" fill="#5c6478">Wagen</text><text x="130" y="0" font-size="52" text-anchor="end" fill="#1f2a3c">' + coach + '</text>' +
    '<text x="-130" y="80" font-size="30" fill="#5c6478">Platz</text><text x="130" y="86" font-size="52" text-anchor="end" fill="#1f2a3c">42</text></g>';
}

const TICKETS = '<g data-s="tickets" font-family="IBM Plex Sans,sans-serif" font-weight="600">' + ticket(-185, "Jonas", "#2f5d8a", 9) + ticket(185, "Lena", "#a8455f", 7) + '</g>';

const ROUTE =
  '<g data-s="route" font-family="IBM Plex Sans,sans-serif" font-weight="600" font-size="25" fill="#1f2a3c">' +
    '<rect x="-120" y="-150" width="240" height="300" rx="22" fill="#fffdf8"/>' +
    '<path d="M-78,-105V105" stroke="#c3c8d2" stroke-width="8" stroke-linecap="round"/>' +
    '<path data-s="leg" stroke-width="9" stroke-linecap="round"/>' +
    '<circle cx="-78" cy="-105" r="11" fill="#2f5d8a"/><text x="-50" y="-96">Hamburg</text>' +
    '<circle cx="-78" cy="38" r="9" fill="#8a90a2"/><text x="-50" y="47">Nürnberg</text>' +
    '<circle cx="-78" cy="105" r="11" fill="#b0473e"/><text x="-50" y="114">München</text>' +
    '<g data-s="dot"><rect x="-15" y="-19" width="30" height="38" rx="9" fill="#fff" stroke="#1f2a3c" stroke-width="4"/><path d="M-9,4H9" stroke="#b0473e" stroke-width="5"/><rect x="-8" y="-12" width="16" height="9" rx="2" fill="#1f2a3c"/></g></g>';

/* ---- the scene ---- */

export function draw() {
  const her = figure("Lena", -1), him = figure("Jonas", 1);
  return '<defs>' +
      PAINT +
      '<radialGradient id="lvGlow" cx=".56" cy=".36" r=".62"><stop offset="0" stop-color="#ffdf9f" stop-opacity=".16"/><stop offset=".6" stop-color="#ffc57d" stop-opacity=".05"/><stop offset="1" stop-color="#111827" stop-opacity=".42"/></radialGradient>' +
    '</defs>' +
    '<g data-s="world">' + VIEW + '<g data-s="carriage">' + CARRIAGE + seat(196, 1) + seat(1084, -1) +
      him.back + her.back + TABLE + CUP +
      '<g data-s="behind">' + CHOCOLATE + '</g>' + him.armF + her.armF + BOOK + phone("phoneHis", "#2f5d8a") + phone("phoneHers", "#a8455f") +
      '<g data-s="piece"><path d="M-9,-8L9,-9L10,7L-8,8Z" fill="#5a2f1e"/></g>' +
      her.armN + SUITCASE + him.armN + '</g><rect x="-80" y="-60" width="1440" height="840" fill="url(#lvGlow)" style="pointer-events:none"/><g data-s="label"></g></g>' +
    '<rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + TICKETS + ROUTE;
}

/** Everything cued. `T` is the timeline; the result draws the scene at time t. */
export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end;
  const news = T.extra(0);
  const f = (x) => x.toFixed(2);

  /* Hands, measured from the neck; +x is towards the other person. */
  const REST = [70, 224], LAP = [36, 212];

  const him = {
    x: track(-190, [[0.2, 318, 2.3], [end(6) - .3, 345, .9]]),
    y: track(215, [[end(6) + .1, 345, .85]]),
    sit: track(0, [[end(6) + .1, 1, .85]]),
    lean: track(2, [[at(4) - .1, 5, .5], [at(5), -3, .3], [end(5), 0, .5], [end(6) + .1, 9, .4], [end(6) + .7, 0, .5], [at(9), 2, .5], [at(11), 7, .22], [at(12), 3, .6], [at(13), -2, .5], [at(13, 7), 4, .5], [news.start, 0, .6], [at(14, 2), 3, .5], [at(15), 5, .4], [at(15, 4), 0, .6]]),
    tilt: track(4, [[2.2, 0, .5], [at(3), -4, .3], [at(4), 6, .5], [at(5), 9, .3], [at(6), 0, .5], [at(7), 2, .4], [at(9), -2, .4], [at(11), -4, .18], [at(12), 0, .5], [at(13), 6, .5], [at(13, 7), -3, .4], [news.start - 1.5, -5, .4], [at(14), 0, .5], [at(15), 4, .3], [end(15) + 1, -2, .6]]),
    turn: track(.5, [[2.2, .8, .5], [at(5), .3, .4], [at(6), .8, .4], [at(12, 5), .25, .5], [at(13), .5, .5], [at(13, 7), .9, .4], [news.start - 1.4, .2, .5], [at(14), .85, .4], [end(15) + .9, .45, .6]]),
    lookX: track(.4, [[2.1, .8, .3], [at(4), .7, .3], [at(5), -.3, .2], [at(6), .8, .2], [at(12, 5), .5, .25], [at(13), -.3, .3], [at(13, 7), .8, .2], [news.start - 1.4, .1, .2], [at(14), .8, .2], [at(15), .6, .2]]),
    lookY: track(.9, [[2.1, .4, .3], [at(3), .9, .2], [at(3, 2), .4, .3], [at(4), .9, .3], [at(5), .9, .2], [at(6), .4, .3], [end(6), .1, .3], [at(12, 5), -1, .25], [at(13), .6, .3], [at(13, 7), 0, .2], [news.start - 1.4, -.9, .2], [at(14), 0, .2], [at(14, 19), .8, .2], [at(15), .1, .2], [end(15) + .1, .8, .3], [end(15) + 1.3, 0, .3]]),
    brow: track(.1, [[at(1), .6, .3], [at(3), .2, .3], [at(5), .9, .2], [at(6), .3, .4], [at(9), .5, .3], [at(10, 2), 1, .3], [at(11), 1.5, .15], [at(12), .9, .5], [at(13), .3, .3], [at(13, 7), 1.1, .3], [at(14, 7), .6, .4], [at(15), .5, .3]]),
    frown: track(0, [[at(1), -.3, .3], [at(3), .7, .3], [at(5), -.9, .2], [at(6), 0, .4], [at(11), .2, .15], [at(12), -.6, .4], [at(13), -.9, .3], [at(14, 7), 0, .5]]),
    smile: track(0, [[at(1), .4, .3], [at(3), -.1, .3], [at(5), .3, .2], [at(6), .5, .4], [at(9, 2), .9, .4], [at(10, 5), .1, .5], [at(11), -.4, .15], [at(13), -.5, .4], [at(14, 9), .3, .4], [at(15), .9, .3]]),
    eyes: track(.85, [[at(5), .75, .2], [at(6), .9, .3], [at(10, 7), 1.15, .2], [at(11), 1.35, .12], [at(12), 1.1, .4], [at(13), .9, .3], [at(15), .85, .4], [end(15) + .9, .3, .4], [end(15) + 2.3, .85, .4]]),
    handN: track([42, 150], [[at(1), [60, 175], .4], [at(3), [96, 128], .5], [at(4), [160, 188], .6], [at(5), [40, 170], .5], [end(5), LAP, .5], [end(6) + .2, REST, .8], [at(9), [84, 170], .4], [at(9, 2), [76, 148], .4], [end(9), REST, .5], [at(11), [56, 104], .22], [at(11, 3), [64, 130], .3], [at(12), REST, .7], [at(13, 2), [64, 0], .5], [at(13, 7), [64, 130], .4], [news.start - 1.2, REST, .5], [at(15), [182, 212], .5], [end(15) + .15, [62, -36], .6], [end(15) + 1.5, REST, .7]]),
    handF: track([106, 216], [[end(6) + .2, [142, 202], .8], [at(11), [212, 90], .22], [at(11, 3), [204, 124], .3], [at(12), [142, 202], .7], [at(13, 7), [206, 126], .4], [news.start - 1.2, [142, 202], .5], [at(15), [100, 210], .4], [end(15) + 1.2, [142, 202], .6]])
  };

  const her = {
    x: track(935, []),
    y: track(345, []),
    sit: track(1, []),
    lean: track(0, [[at(2), 2, .4], [at(4), 9, .6], [at(4, 4), 3, .4], [at(6), 0, .5], [at(8), 4, .4], [at(10), 0, .4], [at(10, 2), 4, .5], [at(12), 2, .4], [at(14), 6, .4], [at(14, 7), 2, .5], [at(14, 15), 8, .5], [end(14) + .5, 0, .8]]),
    tilt: track(11, [[at(1, 1), -6, .5], [at(2), 0, .3], [at(2, 3), 8, .4], [at(2, 8), 9, .3], [end(2), -4, .4], [at(4), 7, .5], [at(4, 4), -5, .25], [at(5), 0, .5], [at(6), 3, .3], [at(6, 8), -3, .4], [at(8), 5, .4], [at(9), 1, .4], [at(10), -5, .25], [at(10, 2), 4, .5], [at(12), 5, .4], [at(12, 5), -6, .4], [at(13), 6, .5], [news.start - 1.4, -5, .4], [at(14), 0, .4], [at(14, 15), 5, .4], [end(15), 0, .5]]),
    turn: track(.5, [[at(1, 1), .85, .5], [at(2, 3), .5, .4], [end(2), .9, .4], [at(10, 2), .7, .4], [at(12, 4), .2, .4], [at(13), .85, .5], [news.start - 1.4, .3, .5], [at(14), .9, .4]]),
    lookX: track(.2, [[at(1, 1), .8, .25], [at(2, 3), .3, .3], [end(2), .8, .3], [at(12, 4), .5, .3], [at(13), .8, .3], [news.start - 1.4, .3, .2], [at(14), .8, .2]]),
    lookY: track(1, [[at(1, 1), -.7, .25], [at(2, 3), 1, .3], [end(2), -.6, .3], [at(4), .9, .3], [at(4, 6), -.6, .3], [end(6) + .3, 0, .6], [at(12, 4), -1, .3], [at(13), 0, .3], [news.start - 1.4, -.9, .2], [at(14), 0, .2], [at(14, 17), .8, .3], [at(15), 0, .3]]),
    brow: track(.1, [[at(1, 1), .8, .3], [at(2, 3), .1, .4], [at(4, 4), 1, .2], [at(5), .4, .5], [at(8), .8, .3], [at(9), .4, .4], [at(10), 1.2, .2], [at(10, 2), .5, .4], [at(11), .9, .3], [at(12), .7, .3], [at(13), .5, .4], [at(14), 1, .3], [at(14, 7), .5, .4], [at(14, 15), .9, .3]]),
    frown: track(0, [[at(2, 3), .4, .3], [end(2), 0, .3], [at(5), -.2, .4], [at(10, 2), -.8, .4], [at(12), -.5, .3], [at(14, 7), 0, .5]]),
    smile: track(.2, [[at(2), .1, .3], [at(4, 4), .8, .3], [at(6), .9, .4], [at(8), .7, .4], [at(9, 2), 1, .4], [at(10), 0, .25], [at(10, 2), -.1, .4], [at(12), .2, .4], [at(13), 0, .4], [at(14, 7), .6, .4], [at(14, 15), 1, .4]]),
    eyes: track(.8, [[at(1, 1), 1, .3], [at(2, 3), .8, .3], [end(2), .95, .3], [at(10), 1.25, .15], [at(10, 2), .95, .5], [at(14), 1.05, .3], [at(14, 15), .9, .4]]),
    handN: track([86, 172], [[at(2, 2), [72, 214], .5], [at(2, 5), [92, 150], .5], [end(3), [92, 160], .3], [at(4), [176, 150], .6], [at(5), REST, .7], [at(6, 2), [168, 150], .4], [at(6, 5), REST, .6], [at(8), [92, 156], .4], [end(8), REST, .5], [at(12, 4), [120, -8], .4], [end(12), REST, .6], [at(14), [112, 40], .3], [at(14, 2), [90, 150], .5], [at(14, 7), [92, 140], .4], [at(14, 13), REST, .5], [at(14, 15), [66, 224], .3], [at(14, 17), [188, 214], .7], [end(14) + .1, REST, .7]]),
    handF: track([112, 164], [[at(2, 2), [142, 202], .5], [at(14, 16), [100, 208], .4], [end(14) + .7, [142, 202], .5]])
  };

  const camera = track([640, 360, 1], [
    [0, [640, 360, 1], 0], [at(2) - .1, [905, 300, 1.5], 0], [at(2, 7), [890, 330, 1.62], 3],
    [at(3) - .1, [380, 200, 1.45], 0], [at(4) - .1, [640, 340, 1.18], 0], [at(5) - .12, [370, 190, 1.55], 0],
    [at(6) - .12, [640, 360, 1.06], 0], [at(8) - .4, [890, 300, 1.5], 0], [at(9) - .1, [390, 300, 1.5], 0],
    [at(10) - .55, [890, 300, 1.5], 0], [at(10, 2), [890, 290, 1.7], 2.4], [at(11) - .08, [385, 285, 1.75], 0],
    [at(11, 3), [385, 290, 1.9], 1.6], [at(12) - .1, [880, 290, 1.45], 0], [at(12, 4), [760, 235, 1.4], .8],
    [at(13) - .12, [390, 300, 1.5], 0], [news.start - 1.55, [640, 360, 1.05], 0], [news.start, [640, 345, 1.16], 4.5],
    [at(14) - .1, [890, 300, 1.45], 0], [at(14, 6) + .3, [780, 330, 1.2], .9], [at(14, 15), [650, 390, 1.35], 1.1], [end(15) + .3, [640, 360, 1.02], 3]
  ]);

  const tickets = track(0, [[at(4, 6) - .1, 1, .45], [end(4) - .05, 0, .3]]);
  const mark9 = track(0, [[at(4, 8), 1, .25]]), mark7 = track(0, [[at(4, 13), 1, .25]]);
  const route = track(0, [[at(10, 3), 1, .45], [at(11) - .1, 0, .15], [at(14, 5) - .2, 1, .4], [at(14, 15) - .1, 0, .3]]);
  // 0 is Hamburg, 1 is München; Nürnberg is .68 of the way
  const dot = track(.45, [[at(10, 3), .85, 2.6], [at(11), .68, 0], [at(14, 9), .02, 2.2]]);
  const suitcase = track([-330, 730], [[0.2, [196, 730], 2.3], [end(6) - .2, [215, 734], .7]]);
  const choc = track([905, 575], [[at(14, 17), [762, 582], .7], [at(14, 19), [655, 582], .5]]);

  const labels = [
    { at: at(1, 7), text: "der Platz", x: 1112, y: 205, up: false },
    { at: at(7, 5), text: "der Koffer", x: 215, y: 470, up: true },
    { at: at(12, 5), text: "die Anzeige", x: 640, y: 112, up: false },
    { at: at(14, 19), text: "die Schokolade", x: 650, y: 528, up: true }
  ];
  const signGlow = track(0, [[at(12, 4), 1, .3], [at(13), 0, .3]]);

  const poseHim = puppet(svg, { name: "Jonas", dir: 1 });
  const poseHer = puppet(svg, { name: "Lena", dir: -1 });
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const move = (key, x, y, extra) => n[key].setAttribute("transform", "translate(" + f(x) + "," + f(y) + ")" + (extra || ""));
  const between = (t, a, b) => t >= a && t < b;

  return function render(t) {
    /* outside */
    n.clouds.setAttribute("transform", "translate(" + f(-(t * 7) % TILE) + ",0)");
    n.far.setAttribute("transform", "translate(" + f(-(t * 26) % TILE) + ",0)");
    n.mid.setAttribute("transform", "translate(" + f(-(t * 95) % TILE) + ",0)");
    n.near.setAttribute("transform", "translate(" + f(-(t * 330) % TILE) + ",0)");
    move("pole", 1400 - ((t * 1500) % 4300), 0);

    /* camera, and the carriage rocking a little against the view */
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t);
    const rock = api.calm ? 0 : Math.sin(t * 2.3) * 1.1 + Math.sin(t * 5.1) * .5;
    // never show past the edge of the picture
    const hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");
    n.carriage.setAttribute("transform", "translate(0," + f(rock) + ")");

    /* people */
    const walking = t < 2.5 ? Math.min(1, t * 2) * Math.min(1, (2.5 - t) * 2) : 0;
    const a = api.life("Jonas", him, t), b = api.life("Lena", her, t);
    a.y -= Math.abs(Math.sin(t * 7)) * 9 * walking;
    a.gripN = between(t, 0, end(5)) || between(t, at(15) + .4, end(15) + .8) ? "hold" : "open";
    a.gripF = "open";
    b.gripN = between(t, at(4), at(4, 4)) || between(t, at(12, 3), end(12)) || between(t, at(6, 2), at(6, 5)) ? "point"
      : between(t, 0, at(2, 2)) || between(t, at(2, 4), at(4)) ? "hold" : "open";
    b.gripF = t < at(2, 2) ? "hold" : "open";
    const ha = poseHim(a), hb = poseHer(b);

    /* things */
    const bookDown = at(2, 2) + .3;
    show("book", t < bookDown); show("bookshut", t >= bookDown);
    move("book", (hb.N[0] + hb.F[0]) / 2 - 8, (hb.N[1] + hb.F[1]) / 2 - 6);
    move("bookshut", 806, 584);
    show("phoneHis", t < end(5)); move("phoneHis", ha.N[0] + 14, ha.N[1] + 4, " rotate(10)");
    show("phoneHers", between(t, at(2, 4), at(4) + .1)); move("phoneHers", hb.N[0] - 14, hb.N[1] + 4, " rotate(-10)");
    const [sx, sy] = suitcase(t); move("case", sx, sy, " rotate(" + f(-9 * walking) + ")");
    const [qx, qy] = choc(t); show("choc", t > at(14, 16)); move("choc", qx, qy);
    show("piece", between(t, at(15) + .5, end(15) + .75)); move("piece", ha.N[0] + 24, ha.N[1] - 9);
    [["steam1", -6, 0], ["steam2", 7, 1.3]].forEach(([key, sx0, ph]) => {
      const w = (k) => Math.sin(t * 1.7 + ph + k) * 6;
      n[key].setAttribute("d", "M" + sx0 + ",-58C" + f(sx0 + w(0)) + ",-72 " + f(sx0 - w(1)) + ",-84 " + f(sx0 + w(2)) + ",-100");
    });

    /* overlays */
    const k = tickets(t), r = route(t);
    n.dim.setAttribute("opacity", f(k * .55));
    show("dim", k > .01); show("tickets", k > .01); show("route", r > .01);
    n.tickets.setAttribute("opacity", f(k));
    move("tickets", 640, 360 + (1 - k) * 40, " scale(" + f(1.2 + .06 * k) + ")");
    n.mark9.setAttribute("opacity", f(mark9(t))); n.mark7.setAttribute("opacity", f(mark7(t)));
    n.route.setAttribute("opacity", f(r));
    // beside whoever is on screen, not over them
    move("route", t < at(12) ? 270 : 480, 300 + (1 - r) * 30, " scale(1.3)");
    const dy = -105 + 210 * dot(t), south = t < at(12);
    move("dot", -78, dy);
    n.leg.setAttribute("d", "M-78," + (south ? -10 : 38) + "V" + f(dy));
    n.leg.setAttribute("stroke", south ? "#b0473e" : "#2f5d8a");
    n.sign.style.filter = "brightness(" + f(1 + signGlow(t) * .5) + ")";

    const label = labels.find((l) => between(t, l.at, l.at + 1.9));
    n.label.innerHTML = label ? api.label(label, t - label.at, z, 1.9) : "";
  };
}
