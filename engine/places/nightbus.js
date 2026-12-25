/*
 * The night bus and where it goes. Six full 1280x720 pictures, one at a time:
 * "drive" (the town goes by), "home" (the stop), "play" (a playground with a dog
 * and a bench), "station", "pond", and "bus" (inside, driver on the right).
 *
 * PAINT goes in <defs>; BEHIND, the people, FRONT, then FALLING. Outside, people
 * stand at about y 660 and the front door is at x DOOR when the bus is at 520. Inside, the
 * floor is at y 640, the passenger seat at 300,512 and the shelf by the windscreen
 * at y 486 from x 965. Ids start with "nb".
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const DOOR = 335;
export const LOOP = 1800;

export const PAINT =
  fade("nbNight", [[0, "#0f1838"], [.6, "#2b3c70"], [1, "#54639a"]]) + fade("nbDay", [[0, "#8cc4e4"], [.7, "#dff0f2"], [1, "#fbe9c8"]]) +
  fade("nbRoad", [[0, "#39415c"], [1, "#262c42"]]) + fade("nbPave", [[0, "#6d7694"], [1, "#454d6b"]]) + fade("nbSnow", [[0, "#f4f7ff"], [1, "#a9b8dc"]]) + fade("nbLawn", [[0, "#4d6a58"], [1, "#324a45"]]) +
  fade("nbBody", [[0, "#e2624d"], [.55, "#c74a3c"], [1, "#8f2f2c"]]) + fade("nbCream", [[0, "#fff3d6"], [1, "#d9c49b"]]) + fade("nbLit", [[0, "#fff0bd"], [1, "#ffc86b"]]) +
  fade("nbBeam", [[0, "#fff1b8", .55], [1, "#fff1b8", 0]], true) + fade("nbWater", [[0, "#41588f"], [1, "#1f2f5c"]]) + fade("nbTrunk", [[0, "#4a3527"], [.6, "#7a5a41"], [1, "#4a3527"]], true) +
  fade("nbInner", [[0, "#e8d3a6"], [1, "#b99462"]]) + fade("nbFloor", [[0, "#6b5548"], [1, "#43342d"]]) + fade("nbSeat", [[0, "#3f7f86"], [1, "#23525c"]]) + fade("nbShelf", [[0, "#5a6172"], [1, "#2d3242"]]) + fade("nbPanel", [[0, "#cf5545"], [1, "#8f2f2c"]]) +
  fade("nbWool", [[0, "#a86c3e"], [.5, "#d39a60"], [1, "#9a5f34"]], true) +
  round("nbGlow", [[0, "#ffe6a4", .8], [.4, "#ffcb6e", .32], [1, "#ffb84a", 0]]) + round("nbMoon", [[0, "#fff8dc", .5], [1, "#fff8dc", 0]]) +
  '<radialGradient id="nbEdge" cx=".5" cy=".45" r=".72"><stop offset=".55" stop-color="#0a1026" stop-opacity="0"/><stop offset="1" stop-color="#0a1026" stop-opacity=".45"/></radialGradient>' +
  '<clipPath id="nbPanes"><path d="M60,120H330V390H60ZM360,120H630V390H360ZM940,96H1262V470H966Z"/></clipPath>';

/* ---- the town ---- */

/** A row of houses LOOP wide, twice, so that it can scroll. */
function row(seed, y, low, high, tones, lit) {
  const r = random(seed);
  let out = "", x = 0;
  while (x < LOOP - 60) {
    const w = Math.min(LOOP - x, 90 + r() * 90), h = low + r() * (high - low), c = tones[Math.floor(r() * tones.length)];
    out += '<path d="M' + n1(x) + "," + y + "V" + n1(y - h) + (r() < .6 ? "L" + n1(x + w / 2) + "," + n1(y - h - 44) + "L" + n1(x + w) + "," + n1(y - h) : "H" + n1(x + w)) + "V" + y + 'Z" fill="' + c + '"/>';
    for (let a = x + 16; a < x + w - 24; a += 32) for (let b = y - h + 18; b < y - 30; b += 42) out += '<rect x="' + n1(a) + '" y="' + n1(b) + '" width="16" height="22" rx="2" fill="' + (r() < lit ? "#ffd67e" : "#0b1230") + '" opacity="' + (r() < lit ? ".95" : ".35") + '"/>';
    x += w + (r() < .3 ? 22 : 0);
  }
  return out + '<g transform="translate(' + LOOP + ',0)">' + out + '</g>';
}
const lamp = (x) => '<g transform="translate(' + x + ',0)"><circle cx="34" cy="262" r="150" fill="url(#nbGlow)"/><path d="M0,600V270Q0,240 30,242" fill="none" stroke="#1a2140" stroke-width="10" stroke-linecap="round"/><path d="M14,240H54L48,262H20Z" fill="#ffe9ae" stroke="#1a2140" stroke-width="4"/></g>';
const FARROW = row(5, 520, 120, 250, ["#1c2850", "#212e5a", "#19244a"], .28), NEARROW = row(13, 560, 90, 190, ["#2c3966", "#34406e", "#283460"], .5);
const STARS = (() => { const r = random(3); let o = ""; for (let i = 0; i < 46; i++) o += '<circle cx="' + n1(r() * 1360 - 40) + '" cy="' + n1(r() * 260) + '" r="' + n1(1 + r() * 1.7) + '"/>'; return '<g fill="#fff" opacity=".8">' + o + '</g>'; })();
const MOON = '<circle cx="1090" cy="120" r="130" fill="url(#nbMoon)"/><circle cx="1090" cy="120" r="38" fill="#fdf3cf"/><circle cx="1078" cy="110" r="7" fill="#e5d7a8"/><circle cx="1102" cy="132" r="5" fill="#e5d7a8"/>';
const SKY = '<rect x="-80" y="-60" width="1440" height="700" fill="url(#nbNight)"/>' + STARS + MOON;

/* ---- the bus from outside: its front at 0, its wheels on 0 ---- */

const wheel = (x) => '<g transform="translate(' + x + ',-46)"><circle r="48" fill="#161a28"/><g data-w="1"><circle r="27" fill="#aeb6c6"/><circle r="9" fill="#4d566c"/><path d="M0,-22V-13M0,13V22M-22,0H-13M13,0H22M-15,-15L-9,-9M9,9L15,15M-15,15L-9,9M9,-9L15,-15" stroke="#5f687e" stroke-width="5" stroke-linecap="round"/></g></g>';
const BUS = '<ellipse cx="-380" cy="2" rx="430" ry="16" fill="#0a1026" opacity=".5"/><path d="M-10,-104L560,-190V40L-10,-66Z" fill="url(#nbBeam)" data-s="nbBeams"/><g data-s="nbHull">' +
  '<path d="M-800,-50V-392Q-800,-420 -770,-420H-46Q-22,-420 -14,-390L4,-190V-62Q4,-46 -12,-46H-790Q-800,-46 -800,-50Z" fill="url(#nbBody)"/><path d="M-800,-196H4V-168H-800Z" fill="url(#nbCream)"/><path d="M-790,-410H-50Q-34,-410 -26,-396" fill="none" stroke="#ff9d86" stroke-width="5" stroke-linecap="round" opacity=".8"/>' +
  [-790, -660, -530, -400].map((x) => '<rect x="' + x + '" y="-370" width="116" height="152" rx="10" fill="url(#nbLit)"/><path d="M' + (x + 8) + ",-226v-34q0,-22 22,-22h10q20,0 20,22v34ZM" + (x + 66) + ',-226v-34q0,-20 20,-20h4q18,0 18,20v34Z" fill="#3f7f86"/><rect x="' + x + '" y="-370" width="116" height="152" rx="10" fill="none" stroke="#5f2220" stroke-width="5"/>').join("") +
  '<path d="M-82,-370H-40L-22,-218H-82Z" fill="url(#nbLit)"/><g data-s="nbDriver"><path d="M-82,-218C-80,-252 -62,-262 -48,-256L-34,-218Z" fill="#35507a"/><circle cx="-60" cy="-282" r="20" fill="#eabf98"/><path d="M-82,-288Q-80,-308 -58,-306Q-40,-304 -40,-290L-30,-287L-42,-285Z" fill="#35507a"/><path d="M-54,-274q8,-4 14,2q-8,5 -16,2Z" fill="#e9e4da"/></g><path d="M-82,-370H-40L-22,-218H-82Z" fill="none" stroke="#5f2220" stroke-width="5"/>' +
  // the doorway, then its two leaves
  '<rect x="-268" y="-376" width="166" height="330" rx="8" fill="#5f2220"/><rect x="-260" y="-368" width="150" height="318" fill="url(#nbLit)"/><path d="M-260,-92H-110V-50H-260Z" fill="#6b5548"/><path d="M-260,-92H-110" stroke="#f2cf74" stroke-width="5"/><path d="M-128,-368V-92" stroke="#e8b23a" stroke-width="7"/>' +
  ['L', 'R'].map((s, i) => '<g data-s="nbLeaf' + s + '"><rect x="' + (i ? -185 : -260) + '" y="-368" width="75" height="318" fill="#c74a3c" stroke="#5f2220" stroke-width="4"/><rect x="' + (i ? -174 : -249) + '" y="-352" width="53" height="210" rx="7" fill="#ffdf95"/><path d="M' + (i ? -166 : -241) + ',-200l34,-120" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/></g>').join("") +
  '<rect x="-520" y="-412" width="236" height="34" rx="6" fill="#141a2e"/><text x="-402" y="-386" font-size="25" font-weight="700" text-anchor="middle" fill="#ffb43a" font-family="IBM Plex Sans,sans-serif">N7 Nachtbus</text>' +
  '<rect x="-16" y="-112" width="20" height="34" rx="7" fill="#fff6cf"/><rect x="-800" y="-112" width="12" height="30" fill="#ff6a4d"/><path d="M-20,-60H8V-48H-20Z" fill="#3b4256"/>' + wheel(-640) + wheel(-318) + '<path data-s="nbBusSnow" d="M-800,-412Q-780,-436 -700,-430T-520,-432T-300,-430T-110,-432Q-40,-438 -20,-408Q-60,-418 -120,-412T-320,-412T-560,-412T-800,-408Z" fill="#fff"/></g>';

/* ---- things at the stops ---- */

const hstop = '<path d="M0,20V-270" stroke="#c4cbdc" stroke-width="9"/><circle cy="-296" r="38" fill="#f5cf3d" stroke="#2f7a43" stroke-width="8"/><text y="-279" font-size="48" font-weight="700" text-anchor="middle" fill="#2f7a43" font-family="IBM Plex Sans,sans-serif">H</text><rect x="-34" y="-246" width="68" height="76" rx="4" fill="#fffdf4"/><path d="M-24,-232h48M-24,-220h48M-24,-208h30M-24,-196h48M-24,-184h36" stroke="#7a86a8" stroke-width="4"/>';
const BENCH = '<path d="M-96,0V-70M96,0V-70" stroke="#30384f" stroke-width="12" stroke-linecap="round"/><path d="M-116,-128H116V-108H-116ZM-116,-160H116V-140H-116Z" fill="#a9713f"/><path d="M-96,-70V-164M96,-70V-164" stroke="#30384f" stroke-width="9"/><path d="M-124,-84H124V-64H-124Z" fill="#c08a52"/><path d="M-124,-84H124" stroke="#e8bd84" stroke-width="4"/>';
const crown = (tones, seed) => { const r = random(seed), b = Array.from({ length: 13 }, () => [(r() - .5) * 200, -290 - r() * 130, 42 + r() * 28]);
  return tones.map((c, i) => '<g fill="' + c + '">' + b.map(([x, y, q]) => '<circle cx="' + n1(x + i * 9) + '" cy="' + n1(y - i * 13) + '" r="' + n1(q * (1 - i * .24)) + '"/>').join("") + '</g>').join(""); };
const tree = (x, y, s, top) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-22,6C-12,-60 -14,-140 -10,-280H12C14,-140 12,-60 26,6Z" fill="url(#nbTrunk)"/><path d="M0,-190L-62,-270M4,-210L64,-300M0,-250L-20,-340" stroke="#5b4130" stroke-width="12" stroke-linecap="round"/>' + top + '</g>';
const snowy = '<path d="M-66,-276Q-40,-252 -14,-212L-8,-222Q-30,-262 -60,-284ZM62,-306Q40,-270 14,-232L10,-244Q34,-286 58,-314Z" fill="#fff"/>';
const AUTUMN = ["#8f4a26", "#c9762e", "#ebaa4a"], SPRING = ["#5f8f4a", "#86b45c", "#f3c6d4"];

const DOG = '<g data-s="nbDog"><ellipse cx="4" cy="2" rx="74" ry="10" fill="#0a1026" opacity=".4"/><path d="M60,-40Q92,-60 88,-92" fill="none" stroke="#5a4032" stroke-width="14" stroke-linecap="round"/><path d="M-40,-118C-50,-60 -44,-20 -40,0H60C78,-30 64,-90 10,-128Z" fill="#7a5843"/><path d="M-40,-90C-46,-40 -42,-20 -40,0H-12C-20,-40 -18,-80 -26,-104Z" fill="#a98263"/><path d="M-46,0h34v-9h-34ZM30,0h36v-10h-36Z" fill="#a98263"/>' +
  '<g data-s="nbDogHead"><path d="M-10,-52C22,-56 42,-32 38,-6C32,20 -8,24 -34,16C-60,14 -86,8 -88,-6C-88,-20 -62,-22 -46,-28C-40,-44 -26,-52 -10,-52Z" fill="#7a5843"/><path data-s="nbJaw" d="M-80,6C-60,14 -44,14 -26,12L-34,26C-52,30 -72,24 -80,6Z" fill="#a98263"/><path d="M6,-50C40,-54 52,-20 40,10C22,14 10,-10 6,-50Z" fill="#4d3528"/><ellipse cx="-86" cy="-12" rx="9" ry="8" fill="#20140f"/><circle cx="-34" cy="-26" r="6" fill="#20140f"/><circle cx="-36" cy="-28" r="2" fill="#fff"/><path d="M-46,-40L-28,-36" stroke="#4d3528" stroke-width="5" stroke-linecap="round"/></g><path d="M-36,-112Q-6,-96 24,-116" stroke="#c4472f" stroke-width="12" fill="none" stroke-linecap="round"/></g>';

const PLAY = // slide and swing
  '<path d="M812,590V330M872,590V330" stroke="#c9a13b" stroke-width="12" stroke-linecap="round"/><path d="M812,380H872M812,430H872M812,480H872M812,530H872" stroke="#e8c35c" stroke-width="8"/><path d="M800,330H890Q960,350 1000,470T1090,580H1130" fill="none" stroke="#1f5a78" stroke-width="30" stroke-linecap="round"/><path d="M800,324H890Q962,346 1004,466T1092,572H1130" fill="none" stroke="#5fb0cf" stroke-width="12" stroke-linecap="round"/><path d="M794,330L842,270L892,330Z" fill="#c74a3c"/>' +
  '<path d="M560,592L596,320L632,592M716,592L740,320L770,592M596,322H740" fill="none" stroke="#7d8cb4" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g data-s="nbSwing"><path d="M644,326V506M694,326V506" stroke="#c4cbdc" stroke-width="4"/><path d="M634,504H704V516H634Z" fill="#c74a3c"/></g>';
const STATION = '<path d="M-80,330H1360V356H-80Z" fill="#2a3356"/><path d="M560,356L640,300H1360V330H560Z" fill="#3a4672"/><path d="M700,356V590M1010,356V590M1300,356V590" stroke="#56648f" stroke-width="16"/><path d="M700,400L740,356M1010,400L970,356M1010,400L1050,356" stroke="#56648f" stroke-width="9"/>' +
  // a train standing far behind
  '<path d="M560,556V446Q560,430 576,430H1360V556Z" fill="#7a86a8"/><path d="M560,510H1360V526H560Z" fill="#c74a3c"/>' + [600, 700, 800, 900, 1000, 1100, 1200, 1300].map((x) => '<rect x="' + x + '" y="452" width="74" height="42" rx="5" fill="#1a2140"/>').join("") +
  '<path d="M860,356V384" stroke="#c4cbdc" stroke-width="6"/><circle cx="860" cy="420" r="38" fill="#fffdf4" stroke="#1a2140" stroke-width="7"/><path d="M860,420V394M860,420L876,430" stroke="#1a2140" stroke-width="5" stroke-linecap="round"/><path d="M1090,356V374M1230,356V374" stroke="#c4cbdc" stroke-width="5"/><rect x="1066" y="372" width="190" height="46" rx="5" fill="#24457e"/><text x="1161" y="405" font-size="30" font-weight="700" text-anchor="middle" fill="#fff" font-family="IBM Plex Sans,sans-serif">Bahnhof</text>' +
  '<g data-s="nbGust" fill="none" stroke="#d9e4ff" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M0,0H150Q184,-2 180,-24T150,-30"/><path d="M60,40H260M-60,86H110Q140,88 138,108T112,112"/></g>';
const reeds = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0,0Q-6,-70 -20,-120M8,0Q10,-80 8,-146M18,0Q26,-60 42,-104" fill="none" stroke="#5f7a55" stroke-width="6" stroke-linecap="round"/><path d="M8,-146V-112M-20,-120L-14,-92M42,-104L32,-80" stroke="#7d4c2a" stroke-width="14" stroke-linecap="round"/></g>';
const POND = '<path d="M-80,470Q300,440 620,452T1360,446V640H-80Z" fill="#2c4346"/><path d="M700,520C820,480 1180,478 1360,500V640H760C680,610 640,550 700,520Z" fill="url(#nbWater)"/><path d="M1040,520h110M1062,536h66M1050,552h90" stroke="#fdf3cf" stroke-width="6" stroke-linecap="round" opacity=".6"/><g data-s="nbRings" fill="none" stroke="#b9cbee" stroke-width="3"><ellipse cx="850" cy="560" rx="30" ry="8"/><ellipse cx="980" cy="592" rx="36" ry="9"/><ellipse cx="1200" cy="570" rx="30" ry="8"/></g>' + reeds(716, 566, 1) + reeds(1250, 520, .9) + reeds(1180, 510, .6);
const WET = '<g fill="#8ea6d8" opacity=".45"><ellipse cx="700" cy="668" rx="120" ry="12"/><ellipse cx="1010" cy="690" rx="150" ry="13"/><ellipse cx="560" cy="704" rx="90" ry="8"/></g>';

const GROUND = '<path d="M-80,560H1360V640H-80Z" fill="url(#nbRoad)"/><path d="M-80,622H1360V790H-80Z" fill="url(#nbPave)"/><path d="M-80,622H1360" stroke="#a5aeca" stroke-width="7"/><path d="M-20,626L-60,790M180,626L160,790M380,626L372,790M580,626V790M780,626L790,790M980,626L1004,790M1180,626L1220,790" stroke="#373f5c" stroke-width="3" opacity=".5"/>';
const FALLEN = (() => { const r = random(31), l = Object.values({ a: "#c4472f", b: "#e0a13a", c: "#9c5a2c" }); let o = ""; for (let i = 0; i < 34; i++) { const x = 520 + r() * 760, y = 640 + r() * 74; o += '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="9" ry="4.500" transform="rotate(' + n1(r() * 80 - 40) + " " + n1(x) + " " + n1(y) + ')" fill="' + l[i % 3] + '"/>'; } return '<g opacity=".85">' + o + '</g>'; })();
const WHITE = '<path d="M-80,556H1360V640H-80Z" fill="#8a9ac6"/><path d="M-80,592H1360M-80,612H1360" stroke="#6b7bab" stroke-width="6" opacity=".5"/><path d="M-80,620Q200,610 520,620T1360,616V790H-80Z" fill="url(#nbSnow)"/><path d="M620,668Q740,650 860,672M980,700Q1100,684 1230,702M420,704Q500,694 580,706" fill="none" stroke="#a9b8dc" stroke-width="5" stroke-linecap="round" opacity=".7"/>';

/* ---- inside ---- */

const seat = (x) => '<g transform="translate(' + x + ',0)"><path d="M-66,640V560M46,640V560" stroke="#8c95a8" stroke-width="11"/><path d="M-92,380Q-94,356 -70,356Q-48,356 -46,380L-34,516H70Q88,516 88,536V552Q88,562 76,562H-66Q-84,562 -86,540Z" fill="url(#nbSeat)"/><path d="M-82,384Q-80,368 -68,368M-34,520H70" fill="none" stroke="#8fcdd0" stroke-width="5" stroke-linecap="round" opacity=".7"/><g fill="#f0c050" opacity=".7"><circle cx="-64" cy="420" r="5"/><circle cx="-60" cy="460" r="5"/><circle cx="-10" cy="540" r="5"/><circle cx="34" cy="540" r="5"/></g></g>';
const INSIDE = '<g data-s="nbIn"><rect x="-80" y="-60" width="1440" height="850" fill="url(#nbNight)"/><g data-s="nbInDay"><rect x="-80" y="-60" width="1440" height="600" fill="url(#nbDay)"/></g>' +
  '<g clip-path="url(#nbPanes)"><g data-s="nbInTown" transform="translate(0,-60)">' + FARROW + NEARROW + '</g><g data-s="nbInGreen"><path d="M-80,330Q300,270 700,320T1360,300V560H-80Z" fill="#8cb866"/><path d="M-80,380Q300,350 700,376T1360,360V560H-80Z" fill="#a9cc74"/></g><g data-s="nbInFlakes" fill="#fff"></g></g>' +
  '<path fill-rule="evenodd" d="M-80,-60H1360V560H-80ZM60,136V374Q60,390 76,390H314Q330,390 330,374V136Q330,120 314,120H76Q60,120 60,136ZM360,136V374Q360,390 376,390H614Q630,390 630,374V136Q630,120 614,120H376Q360,120 360,136ZM940,96L966,470H1262V96Z" fill="url(#nbInner)"/>' +
  '<path d="M60,120H330V390H60ZM360,120H630V390H360ZM940,96L966,470H1262V96Z" fill="none" stroke="#7d5a38" stroke-width="10" stroke-linejoin="round"/><path d="M90,370L190,136M390,370L490,136M1040,440L1130,110" stroke="#fff" stroke-width="16" opacity=".1"/>' +
  '<path d="M-80,-60H1360V56H-80Z" fill="#9c7a4d"/><path d="M-80,58H1360" stroke="#6b4d2c" stroke-width="5"/>' + [140, 420, 700].map((x) => '<rect x="' + x + '" y="26" width="150" height="20" rx="10" fill="#fff6d2"/><ellipse cx="' + (x + 75) + '" cy="52" rx="190" ry="110" fill="url(#nbGlow)" opacity=".55"/>').join("") +
  '<path d="M-80,410H760V424H-80Z" fill="#8f6a40" opacity=".6"/><path d="M-80,560H1360V790H-80Z" fill="url(#nbFloor)"/><path d="M-80,562H1360" stroke="#2f241f" stroke-width="6"/><path d="M-80,610H1360M-80,668H1360" stroke="#2f241f" stroke-width="3" opacity=".5"/>' +
  '<path d="M700,56V640" stroke="#e8b23a" stroke-width="12"/><path d="M697,56V640" stroke="#ffe39a" stroke-width="3"/><g transform="translate(700,330)"><rect x="-15" y="-24" width="30" height="48" rx="7" fill="#c74a3c"/><circle r="8" fill="#fff"/></g>' +
  seat(90) + seat(310) +
  // the driver's seat
  '<path d="M734,420Q730,396 756,396Q778,398 780,420L792,560V700H748Z" fill="#2d3242"/><path d="M742,424Q742,408 756,406" stroke="#7b849a" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
/** Over the driver's legs: the low wall of the cab, the wheel and the shelf by the windscreen. */
const CAB = '<g data-s="nbCab"><path d="M960,486H1360V790H960Z" fill="url(#nbShelf)"/><path d="M948,476H1360V498H948Z" fill="#6d7690"/><path d="M948,477H1360" stroke="#a7b0c8" stroke-width="4"/><g transform="translate(1010,560)"><circle r="24" fill="#141a2e" stroke="#a7b0c8" stroke-width="4"/><path d="M0,0L13,-12" stroke="#ffb43a" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(1076,560)"><circle r="24" fill="#141a2e" stroke="#a7b0c8" stroke-width="4"/><path d="M0,0L-10,-14" stroke="#ffb43a" stroke-width="4" stroke-linecap="round"/></g>' +
  '<path d="M724,574Q724,560 740,560H960V790H724Z" fill="url(#nbPanel)"/><path d="M728,572H960" stroke="#ff9d86" stroke-width="6" stroke-linecap="round"/><path d="M724,640H960V662H724Z" fill="url(#nbCream)"/></g>';
/** The wheel he holds; draw it after his body and before his hands if you can, or simply over him. */
export const WHEEL = '<g data-s="nbWheel"><path d="M950,590L914,504" stroke="#2d3242" stroke-width="13" stroke-linecap="round"/><ellipse cx="912" cy="502" rx="15" ry="58" transform="rotate(-24 912 502)" fill="none" stroke="#141a2e" stroke-width="12"/><ellipse cx="910" cy="500" rx="15" ry="58" transform="rotate(-24 912 502)" fill="none" stroke="#5a6172" stroke-width="3"/></g>';

/* ---- the woolly hat: a hat, and upside down a nest (its rim at 0,0) ---- */

const rib = (y, h) => { let o = ""; for (let x = -60; x <= 60; x += 12) o += "M" + x + "," + (y + 2) + "V" + (y + h - 2); return '<path d="' + o + '" stroke="#7d4a28" stroke-width="3" opacity=".6"/>'; };
export const HAT = '<ellipse cx="0" cy="1" rx="78" ry="8" fill="#0a1026" opacity=".35"/><path d="M-62,-20C-66,-76 -36,-104 0,-104C36,-104 66,-76 62,-20Z" fill="url(#nbWool)"/><path d="M-38,-26C-42,-66 -26,-92 -10,-102M-13,-26V-100M13,-26V-100M38,-26C42,-66 26,-92 10,-102" fill="none" stroke="#7d4a28" stroke-width="3" opacity=".5"/><rect x="-70" y="-28" width="140" height="28" rx="12" fill="#e6b57c" stroke="#8c5830" stroke-width="2.5"/>' + rib(-28, 28) + '<circle cy="-112" r="19" fill="#f2dcb4" stroke="#c79a5c" stroke-width="3" stroke-dasharray="5 4"/>';
export const NEST_BACK = '<ellipse cx="0" cy="88" rx="70" ry="8" fill="#0a1026" opacity=".35"/><ellipse cy="0" rx="76" ry="15" fill="#6b3f22"/>';
export const NEST_FRONT = '<path d="M-72,8C-74,58 -46,90 0,90C46,90 74,58 72,8Z" fill="url(#nbWool)"/><path d="M-42,24C-44,60 -26,82 -12,88M-14,26V88M14,26V88M42,24C44,60 26,82 12,88" fill="none" stroke="#7d4a28" stroke-width="3" opacity=".5"/><path d="M-78,0Q0,26 78,0V22Q0,48 -78,22Z" fill="#e6b57c" stroke="#8c5830" stroke-width="2.500" stroke-linejoin="round"/>' +
  '<path d="M-60,8V24M-46,12V28M-32,14V31M-18,16V33M-4,17V34M10,17V34M24,16V32M38,14V30M52,11V27M66,7V22" stroke="#7d4a28" stroke-width="3" opacity=".6"/>';

/* ---- everything together ---- */

export const BEHIND = '<g data-s="nbOut">' + SKY + '<g data-s="nbDayLight"><rect x="-80" y="-60" width="1440" height="700" fill="url(#nbDay)"/><circle cx="1010" cy="150" r="150" fill="url(#nbGlow)"/><circle cx="1010" cy="150" r="42" fill="#fff4c4"/><g fill="#fff" opacity=".85"><ellipse cx="300" cy="130" rx="90" ry="22"/><ellipse cx="350" cy="112" rx="56" ry="26"/><ellipse cx="720" cy="90" rx="70" ry="18"/><ellipse cx="690" cy="78" rx="40" ry="20"/></g></g>' +
    '<g data-s="nbHills"><path d="M-80,430Q120,340 420,400T960,380T1360,410V640H-80Z" fill="#b7d59a"/></g><g data-s="nbFar">' + FARROW + '</g><g data-s="nbNear">' + NEARROW + '</g>' +
    '<g data-s="nbLawn"><path d="M-80,520Q300,500 700,512T1360,506V640H-80Z" fill="url(#nbLawn)"/><path data-s="nbLawnWhite" d="M-80,520Q300,500 700,512T1360,506V640H-80Z" fill="#b9c6e6"/></g>' +
    '<g data-s="nbStation">' + STATION + '</g><g data-s="nbPond">' + POND + '</g>' + GROUND + '<g data-s="nbWhite">' + WHITE + '</g><g data-s="nbGreen"><path d="M-80,520Q300,500 700,512T1360,506V566H-80Z" fill="#8cb866"/><path d="M-80,622H1360V790H-80Z" fill="#d8cfb6"/><path d="M-80,622H1360" stroke="#fff" stroke-width="7"/></g>' +
    '<g data-s="nbOrchard">' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => tree(i * 450 + 120, 560, .62, crown(SPRING, 7 + i % 4))).join("") + '</g>' +
    '<g data-s="nbPlay">' + PLAY + '</g><g data-s="nbLeaves">' + FALLEN + '</g><g data-s="nbWet">' + WET + '</g><g data-s="nbLamps">' + [0, 600, 1200, 1800, 2400, 3000].map(lamp).join("") + '</g><g data-s="nbLamp1">' + lamp(660) + '</g>' +
    '<g data-s="nbTree">' + tree(1130, 632, 1, '<g data-s="nbAutumn">' + crown(AUTUMN, 7) + '</g><g data-s="nbSpring">' + crown(SPRING, 7) + '</g><g data-s="nbBare">' + snowy + '</g>') + '</g><g data-s="nbSign" transform="translate(790,636)">' + hstop + '</g>' +
    '<g data-s="nbDogAt" transform="translate(1130,664)">' + DOG + '</g><g data-s="nbBus">' + BUS + '</g></g>' + INSIDE;
export const FRONT = CAB;
/** Its feet at 0,0; big enough for somebody small underneath. */
export const BENCH_SNOW = '<g data-s="nbBench" transform="translate(1040,668) scale(1.35)">' + BENCH + '<path d="M-126,-84Q-100,-104 -40,-98T60,-100T126,-84ZM-118,-160Q-80,-176 0,-170T118,-160Z" fill="#fff"/></g>';

const many = (seed, count, one) => { const r = random(seed); let o = ""; for (let i = 0; i < count; i++) o += one(-60 + r() * 1400, r() * 800, r()); return '<g>' + o + '</g><g transform="translate(0,-800)">' + o + '</g>'; };
const flake = (size) => (x, y, q) => '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(size * (.6 + q * .7)) + '"/>';
export const FALLING = '<g data-s="nbFlakes1" fill="#fff" opacity=".8">' + many(17, 90, flake(2.4)) + '</g><g data-s="nbFlakes2" fill="#fff">' + many(41, 46, flake(4.4)) + '</g><g data-s="nbRain" stroke="#b9cbee" stroke-width="2.500" stroke-linecap="round" opacity=".6">' + many(29, 110, (x, y, q) => '<path d="M' + n1(x) + "," + n1(y) + "l" + n1(-4 - q * 3) + "," + n1(20 + q * 14) + '"/>') + '</g>';
export const EDGE = '<rect width="1280" height="720" fill="url(#nbEdge)" style="pointer-events:none"/>';

/**
 * at(t, where, { bus, far, open, snow, spring, bark, driver, roll }): bus is where its front stands, far how
 * many units it has driven, open 0..1 the door, roll how fast it goes (0..1).
 */
export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };
  const wheels = [...n.nbBus.querySelectorAll("[data-w]")];
  n.nbInFlakes.innerHTML = many(53, 60, flake(3.4));
  return (time, where, { bus = 520, far = 0, open = 0, snow = 0, spring = 0, bark = 0, driver = 1, roll = 0 }) => {
    const t = calm ? 0 : time, inside = where === "bus", move = (key, x, y, more) => n[key].setAttribute("transform", "translate(" + n1(x) + "," + n1(y) + ")" + (more || ""));
    show("nbOut", !inside); show("nbIn", inside); show("nbCab", inside); show("nbWheel", inside);
    show("nbBench", where === "play" && snow);
    show("nbFlakes1", snow && !inside); show("nbFlakes2", snow && !inside); show("nbRain", where === "pond");
    if (snow) { move("nbFlakes1", Math.sin(t * .6) * 20, (t * 60) % 800); move("nbFlakes2", Math.sin(t * .8 + 1) * 30, (t * 110) % 800); }
    if (where === "pond") { move("nbRain", -((t * 900) % 800) * .2, (t * 900) % 800); [...n.nbRings.children].forEach((e, i) => { const p = (t * .8 + i * .37) % 1; e.setAttribute("opacity", n1(1 - p)); e.setAttribute("rx", n1(10 + p * 40)); e.setAttribute("ry", n1(3 + p * 10)); }); }
    if (inside) {
      show("nbInDay", spring); show("nbInGreen", spring); show("nbInTown", !spring); show("nbInFlakes", snow);
      move("nbInTown", -((far * .5) % LOOP), -60); move("nbInFlakes", -((far * .6) % 60), (t * 70) % 800);
      return;
    }
    show("nbDayLight", spring); show("nbGreen", spring); show("nbWhite", snow); show("nbBusSnow", snow); show("nbLawnWhite", snow);
    show("nbHills", spring); show("nbOrchard", spring && where === "drive"); show("nbFar", !spring); show("nbNear", !spring && (where === "drive" || where === "home")); show("nbLamps", where === "drive" && !spring); show("nbLamp1", where === "home" && !spring);
    ["Far", "Near"].forEach((k, i) => move("nb" + k, where === "drive" ? -((far * (i ? .45 : .2)) % LOOP) : i ? -240 : -500, 0));
    move("nbLamps", -(far % 1800), 0); move("nbOrchard", -(far % 1800), 0);
    show("nbLawn", where === "play" || where === "pond"); show("nbPlay", where === "play"); show("nbStation", where === "station"); show("nbPond", where === "pond"); show("nbWet", where === "pond");
    show("nbLeaves", where !== "drive" && !snow && !spring); show("nbSign", where === "home"); show("nbTree", where === "home");
    show("nbAutumn", !snow && !spring); show("nbSpring", spring); show("nbBare", snow);
    show("nbDogAt", where === "play" && !snow);
    if (where === "play") { n.nbSwing.setAttribute("transform", "rotate(" + n1(Math.sin(t * 1.6) * 5) + ",668,326)"); n.nbDogHead.setAttribute("transform", "translate(-26," + n1(-138 - bark * 10) + ") rotate(" + n1(bark * 12) + ")"); n.nbJaw.setAttribute("transform", "rotate(" + n1(-bark * 20) + ",-26,8)"); }
    if (where === "station") move("nbGust", 520 + ((t * 420) % 900), 480 + Math.sin(t * 2) * 30);
    move("nbBus", bus, 640, ""); show("nbDriver", driver); show("nbBeams", !spring);
    n.nbHull.setAttribute("transform", "translate(0," + n1(Math.sin(t * 17) * 1.6 * roll + Math.sin(t * 5) * 1.2 * roll) + ")");
    wheels.forEach((w) => w.setAttribute("transform", "rotate(" + n1((far + bus) * 1.2 % 360) + ")"));
    // the leaves of the door slide to the two sides
    n.nbLeafL.setAttribute("transform", "translate(-260,0) scale(" + (1 - open * .82).toFixed(3) + ",1) translate(260,0)");
    n.nbLeafR.setAttribute("transform", "translate(-110,0) scale(" + (1 - open * .82).toFixed(3) + ",1) translate(110,0)");
  };
}
