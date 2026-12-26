/*
 * A lighthouse by the sea at night. Full 1280x720 pictures, one at a time: "sea" (the tower
 * from far away, on the left), "lamp" (the room at the top, two stands and a lever), "stairs"
 * (they go down to the right), "rocks" (the foot of the tower, rocks out in the water) and
 * "under" (the sea floor).
 *
 * PAINT goes in <defs>. Then BASE (sky and sea, shared), far things, ROCKS, WATER, whoever
 * swims, SURF, PLACES, people, FALLING. Water lines: the horizon is at y 400 (330 in "lamp"), a
 * swimmer's water line about y 600 by the rocks. Floors: "lamp" 668, "rocks" 606 up to x 530,
 * "stairs" stairY(x). The tower's light is at LIGHT. Ids start with "lh".
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const LIGHT = [250, 172];
export const STAND = [800, 1080], STANDY = 474;
export const stairY = (x) => 236 + (x - 120) * .42;

export const PAINT =
  fade("lhSky", [[0, "#101b40"], [.55, "#2c4579"], [1, "#7187b0"]]) + fade("lhGrey", [[0, "#0d1322"], [.6, "#2a3448"], [1, "#4c596c"]]) + fade("lhSea", [[0, "#5672a4"], [.25, "#2f4d82"], [1, "#152750"]]) +
  fade("lhWave1", [[0, "#5b7cb0"], [.12, "#3c5d96"], [.5, "#24407a"]]) + fade("lhWave2", [[0, "#6d92c4"], [.07, "#355994"], [.4, "#1c3468"]]) + fade("lhWave3", [[0, "#86aad6"], [.05, "#2e528e"], [.35, "#142a58"]]) +
  fade("lhWhite", [[0, "#c9c3bb"], [.45, "#fbf6ea"], [1, "#aaa9b4"]], true) + fade("lhRed", [[0, "#8e2f30"], [.45, "#d95a4c"], [1, "#7a2a33"]], true) + fade("lhRock", [[0, "#7b7f92"], [.3, "#525a72"], [1, "#282f47"]]) + fade("lhRockLit", [[0, "#ffe7ac"], [.4, "#c79a62"], [1, "#6a5048"]]) +
  fade("lhWall", [[0, "#3f7078"], [1, "#2a4f5a"]]) + fade("lhPanel", [[0, "#b98a58"], [1, "#7c5434"]]) + fade("lhFloor", [[0, "#8b5f3c"], [1, "#4e3322"]]) + fade("lhStand", [[0, "#2f3a4c"], [.45, "#6b7a92"], [1, "#2b3446"]], true) +
  fade("lhBrass", [[0, "#8a5d1e"], [.4, "#f2cf74"], [1, "#94631f"]], true) + fade("lhPatina", [[0, "#2f6a66"], [.4, "#93d3c2"], [1, "#2f6c68"]], true) + fade("lhGlassOff", [[0, "#6d8291"], [.4, "#c5d6de"], [1, "#5d7180"]], true) + fade("lhGlassOn", [[0, "#ffd36a"], [.45, "#fffbe2"], [1, "#ffc95a"]], true) +
  fade("lhBeam", [[0, "#fff3bd", .8], [.4, "#ffeaa0", .28], [1, "#ffeaa0", 0]], true) + fade("lhBeamL", [[0, "#ffeaa0", .1], [1, "#fff3bd", .8]], true) +
  fade("lhStairWall", [[0, "#5b5160"], [.5, "#8c7a78"], [1, "#4a4152"]], true) + fade("lhDeep", [[0, "#3f86a8"], [.5, "#1f5280"], [1, "#123059"]]) + fade("lhSand", [[0, "#d1b98a"], [1, "#7e7562"]]) +
  round("lhGlow", [[0, "#fff4c4", .95], [.3, "#ffdb80", .45], [1, "#ffc65a", 0]]) + round("lhMoon", [[0, "#fff8dc", .5], [1, "#fff8dc", 0]]) +
  '<radialGradient id="lhEdge" cx=".5" cy=".45" r=".72"><stop offset=".55" stop-color="#0a1026" stop-opacity="0"/><stop offset="1" stop-color="#0a1026" stop-opacity=".5"/></radialGradient>';

/* ---- lamps ---- */

/** The great lamp, 190 tall, standing on 0,0. `key`+"On" is its light, `key`+"Crack" the damage. */
export const lamp = (key, metal = "lhBrass") => {
  const glass = "M-46,-34C-66,-70 -66,-112 -46,-146H46C66,-112 66,-70 46,-34Z", rings = '<path d="M-54,-56H54M-60,-74H60M-61,-106H61M-55,-126H55" stroke="#38506088" stroke-width="3"/><circle cy="-90" r="21" fill="none" stroke="#38506088" stroke-width="3"/>';
  return '<path d="' + glass + '" fill="url(#lhGlassOff)" stroke="#46525f" stroke-width="3"/><g data-s="' + key + 'On"><circle cy="-90" r="250" fill="url(#lhGlow)"/><path d="' + glass + '" fill="url(#lhGlassOn)" stroke="#c98f2c" stroke-width="3"/><circle cy="-90" r="15" fill="#fff"/></g>' + rings +
    '<path d="M-30,-140C-44,-110 -44,-72 -32,-42" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/><g data-s="' + key + 'Crack"><path d="M8,-146L-6,-112L16,-92L-12,-66L10,-34M-6,-112L-38,-98M16,-92L52,-104M-12,-66L-44,-54" fill="none" stroke="#1b2433" stroke-width="4" stroke-linejoin="round"/><path d="M22,-146L46,-146C54,-132 58,-120 60,-108L34,-118Z" fill="#1b2433"/></g>' +
    '<path d="M-56,0H56V-14L44,-36H-44L-56,-14Z" fill="url(#' + metal + ')" stroke="#4d3512" stroke-width="3" stroke-linejoin="round"/><path d="M-48,-144H48L30,-168H-30Z" fill="url(#' + metal + ')" stroke="#4d3512" stroke-width="3" stroke-linejoin="round"/><path d="M-13,-168Q0,-196 13,-168" fill="none" stroke="#6d4a18" stroke-width="7" stroke-linecap="round"/>';
};
/** A small lantern, its ring at 0,0. */
export const LANTERN = '<circle cy="26" r="170" fill="url(#lhGlow)"/><path d="M-11,8Q0,-12 11,8" fill="none" stroke="#2c3040" stroke-width="4"/><path d="M-15,10H15L18,46H-18Z" fill="#fff0b8" stroke="#2c3040" stroke-width="4" stroke-linejoin="round"/><path d="M-20,44H20V52H-20Z" fill="#2c3040"/><path d="M0,42C-8,33 -2,26 0,17C3,26 8,33 0,42Z" fill="#ff9d2e"/>';

/* ---- sky and sea ---- */

const STARS = (() => { const r = random(5); let o = ""; for (let i = 0; i < 70; i++) o += '<circle cx="' + n1(r() * 1400 - 60) + '" cy="' + n1(r() * 330) + '" r="' + n1(.9 + r() * 1.7) + '"/>'; return o; })();
const cloud = (x, y, s, c) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + c + '"><ellipse rx="150" ry="42"/><ellipse cx="-70" cy="-26" rx="78" ry="44"/><ellipse cx="34" cy="-40" rx="92" ry="56"/><ellipse cx="112" cy="-14" rx="70" ry="38"/></g>';
const wave = (y, period, high, paint, foam) => { let d = "M-480," + y, c = ""; for (let x = -480; x < 1760; x += period) { d += "q" + period * .25 + "," + -high + " " + period * .5 + ",0t" + period * .5 + ",0"; c += "M" + (x + period * .08) + "," + (y - high * .28) + "q" + period * .17 + "," + -high * .42 + " " + period * .34 + ",0"; }
  return '<path d="' + d + 'V1100H-480Z" fill="url(#' + paint + ')"/><path d="' + c + '" fill="none" stroke="#dcebfa" stroke-width="4" stroke-linecap="round" opacity="' + foam + '"/>'; };
export const BASE = '<g data-s="lhBase"><rect x="-80" y="-60" width="1440" height="560" fill="url(#lhSky)"/><g fill="#fff" opacity=".85">' + STARS + '</g><circle cx="1010" cy="130" r="150" fill="url(#lhMoon)"/><circle cx="1010" cy="130" r="40" fill="#fdf3cf"/><circle cx="998" cy="120" r="7" fill="#e5d7a8"/><circle cx="1022" cy="142" r="5" fill="#e5d7a8"/>' +
  '<g data-s="lhBad"><rect x="-80" y="-60" width="1440" height="560" fill="url(#lhGrey)"/><g data-s="lhClouds">' + [[60, 90, 1.5, "#1c2435"], [420, 60, 1.7, "#232d40"], [820, 100, 1.6, "#1a2233"], [1180, 60, 1.6, "#253045"], [250, 200, 1.1, "#2e3a50"], [700, 210, 1.2, "#303d54"], [1130, 200, 1.1, "#2a364b"]].map((a) => cloud(...a)).join("") + '</g><path data-s="lhBolt" d="M905,110L868,214L896,212L856,330L930,190L900,192L934,110Z" fill="#fff8d8"/></g>' +
  '<rect x="-80" y="400" width="1440" height="420" fill="url(#lhSea)"/><path data-s="lhShine" d="M960,412h100M974,428h74M948,446h130M984,466h64" stroke="#fdf3cf" stroke-width="5" stroke-linecap="round" opacity=".55"/><g data-s="lhRow0">' + wave(432, 150, 12, "lhWave1", .3) + '</g><g data-s="lhRow1">' + wave(486, 210, 20, "lhWave1", .4) + '</g></g>';
export const WATER = '<g data-s="lhWater">' + '<g data-s="lhRow2">' + wave(556, 280, 26, "lhWave2", .5) + '</g></g>';
export const SURF = '<g data-s="lhSurf"><g data-s="lhRow3">' + wave(628, 340, 32, "lhWave3", .6) + '</g></g>';

/* ---- the tower from far away ---- */

const TOWER = '<g data-s="lhTower"><path d="M-80,660C-20,560 60,540 130,522C170,508 330,506 372,530C430,548 470,600 520,650C560,690 580,800 580,800H-80Z" fill="url(#lhRock)"/><path d="M20,600L96,560L130,610M210,556L262,540L300,590M380,566L420,610L404,650M120,680L200,640L280,690" fill="none" stroke="#a3a8bb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>' +
  '<g data-s="lhBeams"><path d="M250,172L1420,40V360Z" fill="url(#lhBeam)"/><path d="M250,172L-80,120V236Z" fill="url(#lhBeamL)"/></g>' +
  '<path d="M184,530L210,214H290L316,530Q250,548 184,530Z" fill="url(#lhWhite)"/><path d="M203,300L207,250H293L297,300ZM194,410L199,350H301L306,410ZM186,506L190,460H310L314,506Z" fill="url(#lhRed)"/><path d="M236,530V486Q250,466 264,486V530Z" fill="#3a2a2a"/><g fill="#ffe08a" stroke="#3a3040" stroke-width="3"><rect x="242" y="312" width="16" height="24" rx="7"/><rect x="242" y="424" width="16" height="24" rx="7"/></g>' +
  '<rect x="212" y="138" width="76" height="66" fill="#26344e"/><g data-s="lhFarOn"><circle cx="250" cy="172" r="150" fill="url(#lhGlow)"/><rect x="214" y="140" width="72" height="62" fill="#ffe493"/><circle cx="250" cy="172" r="20" fill="#fff"/></g><path d="M212,138V204M237,138V204M263,138V204M288,138V204" stroke="#2b3040" stroke-width="5"/><path d="M196,204H304V218H196Z" fill="#2b3040"/><path d="M198,204V184M216,204V184M284,204V184M302,204V184M196,184H304" stroke="#2b3040" stroke-width="4"/><path d="M204,140Q212,98 250,92Q288,98 296,140Z" fill="url(#lhRed)"/><path d="M250,92V66" stroke="#2b3040" stroke-width="5"/><circle cx="250" cy="64" r="6" fill="#2b3040"/></g>';

/* ---- the room at the top ---- */

const stand = (x) => '<g transform="translate(' + x + ',0)"><ellipse cy="668" rx="96" ry="12" fill="#1d120a" opacity=".4"/><path d="M-62,664L-44,496H44L62,664Z" fill="url(#lhStand)"/><path d="M-72,474H72V498H-72Z" fill="url(#lhStand)" stroke="#1f2736" stroke-width="3"/><path d="M-70,652H70V670H-70Z" fill="#2b3446"/><path d="M-30,540H30V580H-30Z" fill="url(#lhBrass)" stroke="#4d3512" stroke-width="2"/></g>';
let ribs = ""; for (let x = -40; x < 1340; x += 58) ribs += "M" + x + ",470V604";
const ROOM = '<g data-s="lhRoom"><path fill-rule="evenodd" d="M-80,-60H1360V790H-80ZM-80,112V440H1360V112Z" fill="url(#lhWall)"/><path d="M-80,-60H1360V96H-80Z" fill="#2b4a54"/><path d="M640,-60L-40,100M640,-60L300,100M640,-60V100M640,-60L980,100M640,-60L1320,100" stroke="#1c343d" stroke-width="12"/><path d="M-80,92H1360V114H-80Z" fill="url(#lhPanel)"/><path d="M-80,94H1360" stroke="#e8bd84" stroke-width="3"/>' +
  [60, 340, 640, 940, 1220].map((x) => '<path d="M' + x + ',112V440" stroke="#24414a" stroke-width="20"/><path d="M' + (x - 5) + ',112V440" stroke="#6da0a5" stroke-width="4"/>').join("") + '<path d="M110,420L250,130M390,420L530,130M690,420L830,130M1000,420L1140,130" stroke="#fff" stroke-width="20" opacity=".07"/>' +
  '<path d="M-80,452H1360V608H-80Z" fill="url(#lhPanel)"/><path d="' + ribs + '" stroke="#5f3f26" stroke-width="3" opacity=".6"/><path d="M-80,436H1360V458H-80Z" fill="#d9ad74"/><path d="M-80,438H1360" stroke="#fbdcab" stroke-width="4"/><path d="M-80,604H1360V790H-80Z" fill="url(#lhFloor)"/><path d="M-80,606H1360M-80,646H1360M-80,700H1360" stroke="#2f1f14" stroke-width="4" opacity=".6"/>' +
  // a stool with a cup, a coil of rope
  '<g transform="translate(300,664)"><path d="M-34,0L-24,-84M34,0L24,-84" stroke="#5f3f26" stroke-width="10" stroke-linecap="round"/><rect x="-46" y="-96" width="92" height="16" rx="7" fill="#a9713f"/><path d="M-16,-128H14V-102Q-1,-92 -16,-102Z" fill="#fbf5e8"/><path d="M14,-120Q28,-118 14,-106" fill="none" stroke="#fbf5e8" stroke-width="5"/><path d="M-16,-116H14" stroke="#2f5d8a" stroke-width="5"/></g><g transform="translate(130,650)" fill="none" stroke="#c9a066" stroke-width="13"><ellipse rx="56" ry="17"/><ellipse cy="-13" rx="52" ry="16"/><ellipse cy="-26" rx="48" ry="15"/></g>' +
  stand(800) + stand(1080) + '<g data-s="lhRing"><ellipse cx="1080" cy="474" rx="58" ry="7" fill="#aab6c8" opacity=".55"/><ellipse cx="1080" cy="474" rx="42" ry="4.500" fill="#46536a"/></g><path d="M722,486H752V560H722Z" fill="url(#lhBrass)" stroke="#4d3512" stroke-width="3"/><g data-s="lhLever"><path d="M0,0L-38,-54" stroke="#46525f" stroke-width="10" stroke-linecap="round"/><circle cx="-40" cy="-56" r="13" fill="#c8403d" stroke="#6b1f22" stroke-width="3"/></g><circle cx="736" cy="520" r="9" fill="#4d3512"/></g>';

/* ---- the stairs ---- */

const STAIRS = (() => {
  const r = random(9); let brick = "", steps = "";
  for (let y = -40, i = 0; y < 760; y += 44, i++) for (let x = -80 + (i % 2) * 50; x < 1360; x += 100) brick += '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="94" height="38" rx="5" fill="' + (r() < .5 ? "#fff" : "#1a1020") + '" opacity="' + n1(r() * .1 + .02).replace("0.0", "0.04") + '"/>';
  for (let i = -2; i < 20; i++) { const x = 40 + i * 70, y = stairY(x + 35); steps += '<path d="M' + x + "," + n1(y) + "H" + (x + 78) + 'V900H' + x + 'Z" fill="#5d5462"/><path d="M' + x + "," + n1(y) + "H" + (x + 78) + "V" + n1(y + 14) + "H" + x + 'Z" fill="#a9969a"/><path d="M' + (x + 72) + "," + n1(y + 14) + 'V900" stroke="#3a3342" stroke-width="5"/>'; }
  return '<g data-s="lhStairs"><rect x="-80" y="-60" width="1440" height="850" fill="url(#lhStairWall)"/>' + brick + '<g transform="translate(880,190)"><circle r="74" fill="#3a3342"/><circle r="60" fill="url(#lhGrey)"/><circle data-s="lhPort" r="60" fill="#fffbe0"/><path d="M-60,0H60M0,-60V60" stroke="#3a3342" stroke-width="8"/></g><path d="M-80,' + n1(stairY(-80) - 118) + "L1360," + n1(stairY(1360) - 118) + '" stroke="#3a2a22" stroke-width="13"/><path d="M-80,' + n1(stairY(-80) - 122) + "L1360," + n1(stairY(1360) - 122) + '" stroke="#a9713f" stroke-width="5"/>' + steps + '</g>';
})();

/* ---- the foot of the tower ---- */

const crags = (paint) => '<path d="M776,640L812,540L846,566L884,446L930,520L962,474L1004,560L1040,506L1078,574L1110,548L1150,640Z" fill="url(#' + paint + ')"/>';
export const ROCKS = '<g data-s="lhCrags">' + crags("lhRock") + '<g data-s="lhCragsLit">' + crags("lhRockLit") + '</g><path d="M884,450L896,530L872,590M962,478L956,560M1040,510L1050,580M812,544L824,610" fill="none" stroke="#1d2338" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><g data-s="lhFoam" fill="#eef6ff" opacity=".85"><ellipse cx="800" cy="606" rx="46" ry="11"/><ellipse cx="900" cy="600" rx="62" ry="12"/><ellipse cx="1020" cy="604" rx="58" ry="12"/><ellipse cx="1128" cy="606" rx="44" ry="10"/></g></g>';
const FOOT = '<g data-s="lhFoot"><path d="M-80,590C40,572 300,584 440,596Q520,598 536,618L556,668L540,704L566,800H-80Z" fill="url(#lhRock)"/><path d="M-80,592C40,574 300,586 440,598Q516,600 532,618" fill="none" stroke="#b5bacb" stroke-width="6" stroke-linecap="round"/><path d="M60,640L170,620L240,660M330,630L430,640L470,690M100,700L240,690" fill="none" stroke="#20273c" stroke-width="5" stroke-linecap="round" opacity=".5"/>' +
  '<path d="M-80,-60H190L214,596Q80,612 -80,596Z" fill="url(#lhWhite)"/><path d="M-80,90H196L201,230H-80ZM-80,380H206L211,512H-80Z" fill="url(#lhRed)"/><path d="M66,600V444Q112,392 158,444V600Z" fill="#33262c"/><path d="M76,600V450Q112,410 148,450V600Z" fill="#ffd98a"/><path d="M76,600V450Q84,440 92,434V600Z" fill="#7d4c2a"/></g>';

/* ---- under water ---- */

const weed = (x, y, s, c) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path data-w="1" d="M0,0Q-18,-50 0,-100T4,-190M16,0Q34,-40 18,-84T30,-140M-14,0Q-34,-34 -22,-70T-36,-110" fill="none" stroke="' + c + '" stroke-width="13" stroke-linecap="round"/></g>';
const UNDER = '<g data-s="lhUnder"><rect x="-80" y="-60" width="1440" height="850" fill="url(#lhDeep)"/><path d="M200,-60L40,640H220L360,-60ZM620,-60L560,640H760L740,-60ZM980,-60L1060,640H1220L1080,-60Z" fill="#cdeff5" opacity=".1"/><path d="M-80,560Q100,500 300,548T760,540T1360,520V790H-80Z" fill="#1f4a6c"/><path d="M-80,640Q240,600 560,632T1360,618V790H-80Z" fill="url(#lhSand)"/>' +
  weed(120, 660, 1.1, "#3f8f73") + weed(1180, 650, 1.3, "#2f7a6a") + weed(1040, 640, .8, "#56a27c") + '<g fill="#e58b6a"><path d="M330,690l10,-20l10,20l22,3l-16,15l4,22l-20,-11l-20,11l4,-22l-16,-15Z"/></g><g fill="none" stroke="#d8f3fa" stroke-width="3" opacity=".7" data-s="lhBubbles"><circle r="8"/><circle r="5"/><circle r="11"/><circle r="6"/></g></g>';

/** A small ship with its windows lit, its water line at 0,0, sailing to the left. */
export const SHIP = '<path d="M-200,-54H170L150,20H-150Q-186,-10 -200,-54Z" fill="#c74a3c" stroke="#3a2430" stroke-width="4"/><path d="M-196,-50H168L164,-34H-188Z" fill="#fbf6ea"/><path d="M-60,-54V-124H90V-54ZM-30,-124V-168H60V-124Z" fill="#fbf6ea" stroke="#3a3040" stroke-width="4"/><path d="M92,-54V-130H128V-54Z" fill="#2f5d8a" stroke="#22304a" stroke-width="4"/><path d="M92,-116H128V-102H92Z" fill="#fbf6ea"/><g fill="#ffd97a" stroke="#3a3040" stroke-width="3"><rect x="-18" y="-156" width="26" height="22"/><rect x="20" y="-156" width="26" height="22"/><circle cx="-34" cy="-90" r="11"/><circle cx="6" cy="-90" r="11"/><circle cx="46" cy="-90" r="11"/></g><path d="M-120,-54V-150M-120,-146L-60,-120" stroke="#3a3040" stroke-width="5"/><circle cx="-120" cy="-152" r="7" fill="#fff3b0"/>';

export const PLACES = TOWER + FOOT + ROOM + STAIRS;
export const DEEP = UNDER;
const rain = (() => { const r = random(29); let o = ""; for (let i = 0; i < 120; i++) { const q = r(); o += '<path d="M' + n1(-60 + r() * 1700) + "," + n1(r() * 800) + "l" + n1(-12 - q * 8) + "," + n1(26 + q * 16) + '"/>'; } return '<g>' + o + '</g><g transform="translate(0,-800)">' + o + '</g>'; })();
export const FALLING = '<g data-s="lhRain" stroke="#c6d6f2" stroke-width="2.500" stroke-linecap="round" opacity=".5">' + rain + '</g>';
export const EDGE = '<rect data-s="lhFlash" width="1280" height="720" fill="#eef4ff" style="pointer-events:none"/><rect width="1280" height="720" fill="url(#lhEdge)" style="pointer-events:none"/>';

/** at(t, where, { storm 0..1, light 0..1 the tower, lever 0..1, lit 0..1 the rocks, ring, flash 0..1 }). */
export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; }, dim = (key, v) => { show(key, v > .01); n[key].setAttribute("opacity", v.toFixed(2)); };
  const weeds = [...n.lhUnder.querySelectorAll("[data-w]")];
  return (time, where, { storm = 0, light = 1, lever = 0, lit = 0, ring = 1, flash = 0 }) => {
    const t = calm ? 0 : time, out = where === "sea" || where === "rocks";
    show("lhBase", where !== "stairs" && where !== "under"); show("lhWater", out); show("lhSurf", out); n.lhSurf.setAttribute("transform", "translate(0," + (where === "rocks" ? -8 : 0) + ")"); show("lhTower", where === "sea"); show("lhFoot", where === "rocks"); show("lhCrags", where === "rocks"); show("lhRoom", where === "lamp"); show("lhStairs", where === "stairs"); show("lhUnder", where === "under");
    n.lhBase.setAttribute("transform", "translate(0," + (where === "lamp" ? -70 : 0) + ")");
    dim("lhBad", storm); dim("lhShine", .55 * (1 - storm)); show("lhBolt", flash > .3); dim("lhFlash", where === "under" ? 0 : flash * .45); dim("lhPort", flash);
    n.lhClouds.setAttribute("transform", "translate(" + n1(Math.sin(t * .25) * 60) + ",0)");
    const wild = 1 + storm * 2.6;
    [[432, 150, 14], [486, 210, -20], [556, 280, 30], [628, 340, -42]].forEach(([y, period, speed], i) => {
      const dx = ((t * speed * (1 + storm * 2)) % period + period) % period - period, up = Math.sin(t * (.9 + storm) + i * 1.7) * (3 + storm * 14);
      n["lhRow" + i].setAttribute("transform", "translate(" + n1(dx) + "," + n1(y + up) + ") scale(1," + (i < 3 ? wild : 1 + storm * 1.3).toFixed(2) + ") translate(0," + -y + ")");
    });
    show("lhRain", storm > .4 && out && !calm); if (storm > .4) { const y = (t * 1100) % 800; n.lhRain.setAttribute("transform", "translate(" + n1(-y * .42) + "," + n1(y) + ")"); }
    dim("lhFarOn", light); dim("lhBeams", light * (.86 + .14 * Math.sin(t * 1.7)));
    n.lhLever.setAttribute("transform", "translate(736,520) rotate(" + n1(-lever * 44) + ")"); show("lhRing", ring);
    dim("lhCragsLit", lit); n.lhFoam.setAttribute("transform", "translate(0," + n1(Math.sin(t * 1.4) * 5) + ")");
    if (where === "under") { weeds.forEach((e, i) => e.setAttribute("transform", "skewX(" + n1(Math.sin(t * 1.1 + i) * 5) + ")")); [...n.lhBubbles.children].forEach((e, i) => { const p = (t * .22 + i * .27) % 1; e.setAttribute("cx", n1(500 + i * 170 + Math.sin(p * 9) * 12)); e.setAttribute("cy", n1(640 - p * 640)); }); }
  };
}
