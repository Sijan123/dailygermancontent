/*
 * The reception of a doctor's practice on a winter's day, seen from behind the desk: the
 * waiting corner on the left, the door of the consulting room in the middle, and on the
 * right a big window with the pharmacy across the snowy pavement.
 *
 * Draw order: PAINT inside <defs>, ROOM, the people's backs, DESK, things and arms, GLOW.
 * People stand: neck at y 225, about x 400 and 890, facing each other with the door between
 * them. Things stand on the desk at about y 512, x 180 to 1060; a hand rests at [70, 256]
 * and [130, 236]. The tray for prescriptions is at TRAY. `alive(nodes, calm)` returns
 * at(t, { cross 0..1 how bright the pharmacy's cross blinks }). Ids start with "dp".
 */

const n1 = (x) => x.toFixed(1);
const colours = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + colours(l) + '</linearGradient>';
const round = (id, l, box) => '<radialGradient id="' + id + '" ' + (box || "") + '>' + colours(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const FONT = 'font-family="IBM Plex Sans,sans-serif" font-weight="700"';

export const TRAY = [770, 512];

export const PAINT =
  fade("dpWall", [[0, "#cfdcd0"], [.5, "#ecece0"], [1, "#d8dccd"]]) + fade("dpLow", [[0, "#7fb0ad"], [1, "#5b8d8d"]]) + fade("dpCeil", [[0, "#a9b7ae"], [1, "#dde2d6"]]) + fade("dpFloor", [[0, "#b99a78"], [1, "#7f6248"]]) +
  fade("dpDoor", [[0, "#c9925a"], [.5, "#dba96f"], [1, "#b97f49"]], true) + fade("dpFrame", [[0, "#cfc8b8"], [.5, "#fbf7ec"], [1, "#c9c1af"]], true) + fade("dpSky", [[0, "#8fadc9"], [.7, "#d9e2e6"], [1, "#f4e6cd"]]) + fade("dpSnow", [[0, "#ffffff"], [1, "#b9c8dd"]]) +
  fade("dpTop", [[0, "#f3e7cf"], [.5, "#e2cfac"], [1, "#c5ac84"]]) + fade("dpFront", [[0, "#5b8d8d"], [.2, "#477676"], [1, "#24474b"]]) + fade("dpGlass", [[0, "#fff", .3], [1, "#fff", 0]]) + fade("dpSeat", [[0, "#e58a55"], [1, "#b95f33"]]) + fade("dpPot", [[0, "#8f4a2c"], [.45, "#d98a5e"], [1, "#8f4a2c"]], true) +
  fade("dpSteel", [[0, "#7d8790"], [.45, "#eef2f4"], [1, "#89939b"]], true) + fade("dpShop", [[0, "#fdf3dc"], [1, "#f3d79c"]]) + fade("dpBottle", [[0, "#5a2c12"], [.35, "#b4692c"], [.6, "#8a4a1c"], [1, "#4a220d"]], true) +
  round("dpWarm", [[0, "#fff1c4", .7], [1, "#ffe7a8", 0]]) + round("dpShadow", [[0, "#1d1a12", .45], [1, "#1d1a12", 0]]) + round("dpGreen", [[0, "#6ff0a0", .7], [1, "#4fd98a", 0]]) +
  round("dpGlow", [[0, "#fff4d6", .12], [.6, "#ffe7bd", .03], [1, "#10202a", .4]], 'cx=".5" cy=".38" r=".66"') +
  '<pattern id="dpLine" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13,0V26" stroke="#9fb3a4" stroke-width="2" opacity=".28"/></pattern><pattern id="dpGrain" width="180" height="16" patternUnits="userSpaceOnUse"><path d="M0,5Q50,1 96,6T180,5M20,12Q80,9 150,13" fill="none" stroke="#a5834f" stroke-width="1.6" opacity=".35"/></pattern>';

/* ---- the waiting corner ---- */

const chair = (x) => '<g transform="translate(' + x + ',0)"><ellipse cx="0" cy="634" rx="58" ry="9" fill="url(#dpShadow)"/><path d="M-36,520V632M36,520V632" stroke="url(#dpSteel)" stroke-width="8" stroke-linecap="round"/><path d="M-42,394Q0,382 42,394L38,494H-38Z" fill="url(#dpSeat)" stroke="#8f4524" stroke-width="3"/><path d="M-32,404Q0,394 32,404" fill="none" stroke="#ffc79d" stroke-width="4" opacity=".7"/><path d="M-48,500Q0,490 48,500V520Q0,528 -48,520Z" fill="#d9763f" stroke="#8f4524" stroke-width="3"/></g>';
const PLANT = '<g transform="translate(26,632)"><path d="M-34,-70H34L26,0H-26Z" fill="url(#dpPot)"/><path d="M-38,-80H38V-64H-38Z" fill="url(#dpPot)" stroke="#7a3c22" stroke-width="2"/>' + [[-62, -230, -40], [-34, -290, -14], [4, -318, 6], [40, -280, 26], [66, -216, 44], [-18, -210, -8], [26, -200, 18]].map(([x, y, b], i) => '<path d="M0,-78Q' + b * .3 + "," + (y * .6) + " " + x + "," + y + '" fill="none" stroke="#3f7350" stroke-width="5"/><path d="M' + x + "," + y + "c" + (-26 - i) + ",14 -24,44 " + (-x * .12 - 2) + ",66c24,-16 30,-46 " + (x * .12 + 2) + ',-66Z" fill="' + ["#4f8a5e", "#66a374", "#5a9668"][i % 3] + '" stroke="#356145" stroke-width="2"/>').join("") + '</g>';
const EYES = '<g transform="translate(330,118)"><rect x="-58" y="-8" width="126" height="186" rx="4" fill="#26403f" opacity=".2" transform="translate(5,7)"/><rect x="-60" y="-10" width="126" height="188" rx="4" fill="#fffdf6" stroke="#8a9c92" stroke-width="4"/><g text-anchor="middle" fill="#1f2a3c" ' + FONT + '><text x="3" y="52" font-size="56">E</text><text x="3" y="88" font-size="31">F B</text><text x="3" y="116" font-size="22">T O Z</text><text x="3" y="138" font-size="16">L P E D</text><text x="3" y="155" font-size="11">F E L O P</text></g></g>';
/* leaflets in a rack */
const RACK = '<g transform="translate(150,150)"><path d="M-88,0H88V176H-88Z" fill="#f7f1e2" stroke="#a89d83" stroke-width="4"/>' + [0, 1].map((r) => [0, 1, 2].map((c) => { const t = ["#c9574a", "#3f7fa8", "#e0a63c", "#5d9a68", "#8a6bb0", "#d9763f"][r * 3 + c]; return '<g transform="translate(' + (-54 + c * 54) + "," + (12 + r * 82) + ')"><rect x="-21" width="42" height="62" rx="2" fill="#fff"/><rect x="-21" width="42" height="24" rx="2" fill="' + t + '"/><path d="M-13,36H13M-13,46H7" stroke="#a9b0b5" stroke-width="4"/></g>'; }).join("") + '<path d="M-84,' + (56 + r * 82) + "H84V" + (80 + r * 82) + 'H-84Z" fill="#dfe9e6" stroke="#8fa7a2" stroke-width="2" opacity=".8"/>').join("") + '</g>';
const TABLE = '<g transform="translate(300,632)"><path d="M0,-70V-4M-26,0H26" stroke="url(#dpSteel)" stroke-width="9" stroke-linecap="round"/></g>';

/* ---- the consulting room's door ---- */

const DOOR = '<path d="M540,640V136H752V640Z" fill="url(#dpFrame)"/><path d="M540,640V136H752V640" fill="none" stroke="#9f967f" stroke-width="3"/><path d="M560,640V156H732V640Z" fill="url(#dpDoor)"/><path d="M563,638V159H730" fill="none" stroke="#f3d0a0" stroke-width="3" opacity=".7"/><path d="M590,186H702V316H590ZM590,336H702V600H590Z" fill="none" stroke="#9a6536" stroke-width="3" opacity=".55"/>' +
  '<g transform="translate(646,238)"><rect x="-66" y="-34" width="132" height="66" rx="8" fill="#2f6a6b"/><rect x="-66" y="-34" width="132" height="66" rx="8" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/><text y="-6" font-size="19" text-anchor="middle" fill="#fff" ' + FONT + '>Dr. Linde</text><text y="18" font-size="15" text-anchor="middle" fill="#cfe8e2" ' + FONT + '>Sprechzimmer</text></g><path d="M578,362V398" stroke="#6b7680" stroke-width="13" stroke-linecap="round"/><path d="M578,374H614" stroke="url(#dpSteel)" stroke-width="10" stroke-linecap="round"/>';

/* ---- the window: the pharmacy next door ---- */

const FALL = 380;
const flakes = (() => { const r = random(61); let o = ""; for (let i = 0; i < 44; i++) o += '<circle cx="' + n1(1020 + r() * 280) + '" cy="' + n1(r() * FALL) + '" r="' + n1(1.5 + r() * 2.2) + '"/>'; return '<g>' + o + '</g><g transform="translate(0,-' + FALL + ')">' + o + '</g>'; })();
const CROSS = "M-9,-26H9V-9H26V9H9V26H-9V9H-26V-9H-9Z";
const WINDOW = '<clipPath id="dpPane"><path d="M1040,84H1300V432H1040Z"/></clipPath><g clip-path="url(#dpPane)"><rect x="1030" y="70" width="290" height="380" fill="url(#dpSky)"/><path d="M1064,440V156H1300V440Z" fill="#d6a37a"/><path d="M1052,160L1078,112H1310V160Z" fill="url(#dpSnow)"/><path d="M1084,178H1300V226H1084Z" fill="#2f6b4a"/><text x="1091" y="211" font-size="27" fill="#fff" textLength="164" ' + FONT + '>APOTHEKE</text>' +
  '<path d="M1090,244H1180V372H1090ZM1196,244H1254V430H1196Z" fill="url(#dpShop)" stroke="#6b4630" stroke-width="5"/><g><path d="M1098,340H1172" stroke="#8a5f3d" stroke-width="5"/><rect x="1104" y="312" width="14" height="26" fill="#c9574a"/><rect x="1124" y="304" width="16" height="34" fill="#3f7fa8"/><rect x="1146" y="316" width="18" height="22" fill="#5d9a68"/></g><path d="M1204,300V380" stroke="#6b4630" stroke-width="5" stroke-linecap="round"/><path d="M1030,408Q1150,394 1310,410V450H1030Z" fill="url(#dpSnow)"/>' +
  '<g transform="translate(1135,282)"><circle data-s="dpHalo" r="52" fill="url(#dpGreen)"/><path d="' + CROSS + '" fill="#1f9a55" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g><g data-s="dpFlakes" fill="#fff" opacity=".95">' + flakes + '</g><path d="M1050,430L1180,84H1226L1100,430Z" fill="url(#dpGlass)"/></g>' +
  '<path d="M1040,84H1300V432H1040Z" fill="none" stroke="url(#dpFrame)" stroke-width="18"/><path d="M1040,84H1300M1040,84V432" stroke="#a79e88" stroke-width="2" opacity=".6"/><path d="M1018,434H1310V452H1018Z" fill="#fbf7ec"/><path d="M1018,452H1310V459H1018Z" fill="#a79e88"/>';

export const ROOM = '<rect x="-80" y="-60" width="1440" height="720" fill="url(#dpWall)"/><rect x="-80" y="-60" width="1440" height="500" fill="url(#dpLine)"/><path d="M-80,-60H1360V26H-80Z" fill="url(#dpCeil)"/><path d="M-80,27H1360" stroke="#93a398" stroke-width="3"/><path d="M-80,464H1360V640H-80Z" fill="url(#dpLow)"/><path d="M-80,458H1360V470H-80Z" fill="#f7f3e6"/><path d="M-80,471H1360" stroke="#3f6b6c" stroke-width="3" opacity=".6"/>' +
  '<ellipse cx="400" cy="60" rx="260" ry="210" fill="url(#dpWarm)"/><ellipse cx="880" cy="60" rx="260" ry="210" fill="url(#dpWarm)"/><g fill="#fffdf0" stroke="#b9c2b5" stroke-width="3"><rect x="320" y="14" width="160" height="16" rx="8"/><rect x="800" y="14" width="160" height="16" rx="8"/></g>' +
  RACK + EYES + WINDOW + DOOR + '<path d="M-80,640H1360V790H-80Z" fill="url(#dpFloor)"/><path d="M-80,628H540M752,628H1360" stroke="#f7f3e6" stroke-width="12"/>' + TABLE + chair(112) + chair(216) + PLANT +
  '<g transform="translate(646,88)"><path d="M-70,-150V-20M70,-150V-20" stroke="#7d8790" stroke-width="4"/><rect x="-116" y="-24" width="232" height="52" rx="10" fill="#2f6a6b" stroke="#fff" stroke-width="4"/><text y="13" font-size="31" text-anchor="middle" fill="#fff" ' + FONT + '>Anmeldung</text></g>';

export const DESK = (() => {
  let slats = ""; for (let x = 160; x < 1090; x += 46) slats += '<path d="M' + x + ',566V760" stroke="#1d3a3d" stroke-width="3" opacity=".7"/><path d="M' + (x + 4) + ',566V760" stroke="#8fbab6" stroke-width="2" opacity=".35"/>';
  const [tx, ty] = TRAY;
  return '<path d="M140,540H1100V800H140Z" fill="url(#dpFront)"/>' + slats + '<path d="M140,538H1100V562H140Z" fill="#0f2225" opacity=".45"/><path d="M150,486H1090L1130,530H110Z" fill="url(#dpTop)"/><path d="M150,486H1090L1130,530H110Z" fill="url(#dpGrain)"/><path d="M150,487H1090" stroke="#fffaf0" stroke-width="3" opacity=".8"/><path d="M110,530H1130V542Q1130,549 1122,549H118Q110,549 110,542Z" fill="#b1966c"/><path d="M110,531H1130" stroke="#fff6e0" stroke-width="2.5"/>' +
    // pens, tissues, and the tray for prescriptions, which is empty
    '<g transform="translate(196,508)"><ellipse cx="3" cy="2" rx="28" ry="6" fill="url(#dpShadow)"/><path d="M-12,-40L-18,-78M0,-40L2,-86M10,-40L20,-74" stroke-width="7" stroke-linecap="round" stroke="#c9574a"/><path d="M0,-40L2,-86" stroke="#3f7fa8" stroke-width="7" stroke-linecap="round"/><path d="M-20,-46H20L17,0H-17Z" fill="#fffaf0" stroke="#a89d83" stroke-width="2"/><path d="M-19,-30H19" stroke="#2f6a6b" stroke-width="6"/></g>' +
    '<g transform="translate(1046,510)"><ellipse cx="4" cy="2" rx="50" ry="7" fill="url(#dpShadow)"/><path d="M-14,-44Q-20,-72 -2,-70Q4,-88 18,-72Q26,-60 14,-44Z" fill="#fff" stroke="#c3ccd2" stroke-width="2"/><path d="M-44,-46H44V0H-44Z" fill="#7fb6cf" stroke="#4d8299" stroke-width="2"/><path d="M-20,-46H20Q14,-39 0,-39T-20,-46Z" fill="#3f6f86"/><path d="M-44,-20Q-22,-32 0,-20T44,-20V0H-44Z" fill="#a9d4e4"/></g>' +
    '<g transform="translate(' + tx + "," + ty + ')"><ellipse cx="4" cy="5" rx="88" ry="8" fill="url(#dpShadow)"/><path d="M-66,-20H66L80,4H-80Z" fill="#8fa4a6"/><path d="M-58,-16H58L68,-1H-68Z" fill="#cfdcdb"/><path d="M-82,2H82V20Q82,24 78,24H-78Q-82,24 -82,20Z" fill="#5f7a7e"/><rect x="-46" y="4" width="92" height="19" rx="4" fill="#fffdf6"/><text y="19" font-size="16" text-anchor="middle" fill="#24474b" ' + FONT + '>Rezepte</text></g>';
})();
export const GLOW = '<rect x="-80" y="-60" width="1440" height="850" fill="url(#dpGlow)" style="pointer-events:none"/>';

/** A brown bottle of cough syrup on 0,0, 116 high, with a measuring spoon beside it when `spoon`. */
export const SYRUP = '<ellipse cx="4" cy="1" rx="36" ry="6" fill="url(#dpShadow)"/><path d="M-11,-94V-84Q-11,-76 -22,-70Q-28,-66 -28,-58V-8Q-28,0 -20,0H20Q28,0 28,-8V-58Q28,-66 22,-70Q11,-76 11,-84V-94Z" fill="url(#dpBottle)" stroke="#3a1a08" stroke-width="2"/><rect x="-15" y="-114" width="30" height="24" rx="4" fill="#fffaf0" stroke="#a89d83" stroke-width="2"/><path d="M-8,-112V-92M0,-112V-92M8,-112V-92" stroke="#cbbfa5" stroke-width="2"/><rect x="-28" y="-56" width="56" height="42" fill="#fffdf6"/><path d="M-28,-56H28V-46H-28Z" fill="#1f9a55"/><text y="-28" font-size="8.200" text-anchor="middle" fill="#1f2a3c" ' + FONT + '>HUSTENSAFT</text><path d="M-18,-21H18" stroke="#a9b0b5" stroke-width="3"/><path d="M-21,-60V-66" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>';
/** The pharmacy's cross, 52 wide, round 0,0. */
export const PHARMACY = '<path d="' + CROSS + '" fill="#1f9a55" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>';

export function alive(n, calm) {
  return (time, { cross = .5 }) => {
    const t = calm ? 0 : time;
    n.dpFlakes.setAttribute("transform", "translate(" + n1(Math.sin(t * .5) * 9) + "," + n1(80 + (t * 36) % FALL) + ")");
    n.dpHalo.setAttribute("opacity", n1(Math.min(1, cross * (.75 + .25 * Math.sin(t * 2.4)))));
  };
}
