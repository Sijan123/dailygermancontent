/*
 * A lake in autumn. Four pictures, one at a time:
 *   "shore"  2400 wide: a grassy bank (x 0 to 430), the lake, a jetty (DECK, x 985 to 1340), a fence at
 *            1480, a meadow and a boathouse (wall at 1990, door about 2210). There is sky up to y -500.
 *   "hill"   1350 wide: a track down to the edge, slopeY(x), the lake far below on the right
 *   "shed"   the inside of the boathouse in the evening, a stand for a boat in the middle
 *   "night"  the lake at night, its water line MIRROR. mirror 0..1 takes the shores and the ripples
 *            away until only stars are left, above and below; go is how far the stars have moved.
 *
 * PAINT goes in <defs>, then BACK, whoever swims, FRONT (the water in front of a boat), people, EDGE.
 * A boat in the lake by day has its water line at WATERLINE. Ids start with "lk".
 */

const n1 = (x) => x.toFixed(1);
const stops = (l) => l.map(([o, c, a]) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>').join("");
const fade = (id, l, across) => '<linearGradient id="' + id + '" x1="0" y1="0" ' + (across ? 'x2="1" y2="0"' : 'x2="0" y2="1"') + '>' + stops(l) + '</linearGradient>';
const round = (id, l) => '<radialGradient id="' + id + '">' + stops(l) + '</radialGradient>';
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const WIDTH = { shore: 2400, hill: 1350, shed: 1280, night: 1280 }, DECK = 530, WATERLINE = 588, MIRROR = 400;
export const slopeY = (x) => (x < 760 ? 210 + x * .36 : 210 + 760 * .36 + 16 * Math.sin(Math.min(1, (x - 760) / 120) * Math.PI / 2) - Math.max(0, x - 820) * .22);

export const PAINT =
  fade("lkSky", [[0, "#4f9fd0"], [.6, "#9ed2e8"], [1, "#fdeecb"]]) + fade("lkDawn", [[0, "#7f9fd6"], [.6, "#f3c3b4"], [1, "#ffe6a8"]]) + fade("lkWater", [[0, "#a9d8e2"], [.3, "#5aa9c0"], [1, "#2c6f90"]]) + fade("lkFront", [[0, "#6bb6c9"], [.2, "#3f8fab"], [1, "#1f5a7a"]]) +
  fade("lkGrass", [[0, "#b3c25c"], [.3, "#8fa845"], [1, "#56752f"]]) + fade("lkHill1", [[0, "#9db7a0"], [1, "#7f9f86"]]) + fade("lkHill2", [[0, "#c79a58"], [1, "#8f8a4c"]]) + fade("lkWood", [[0, "#d09a62"], [1, "#8a5a34"]]) + fade("lkPost", [[0, "#5f3f26"], [.45, "#a5744a"], [1, "#523420"]], true) +
  fade("lkRed", [[0, "#b9503c"], [1, "#8a3428"]]) + fade("lkRoof", [[0, "#5d6b7c"], [1, "#3b4655"]]) + fade("lkTrack", [[0, "#c9a57a"], [1, "#9c7850"]]) + fade("lkWall", [[0, "#5a3e33"], [1, "#835a40"]]) + fade("lkFloor", [[0, "#7b5438"], [1, "#452c1d"]]) + fade("lkDusk", [[0, "#26315f"], [.6, "#8a5f8f"], [1, "#f0a06a"]]) +
  fade("lkNight", [[0, "#0b1238"], [.55, "#1e2f6e"], [1, "#4a5fa6"]]) + fade("lkDeep", [[0, "#080e2e"], [.6, "#14225a"], [1, "#22387a"]]) + round("lkSun", [[0, "#fff6d0"], [.3, "#ffe9a0", .7], [1, "#ffe9a0", 0]]) + round("lkLamp", [[0, "#ffe6a6", .85], [.4, "#ffc86a", .3], [1, "#ffc86a", 0]]) + round("lkMilk", [[0, "#cfd8ff", .34], [.6, "#9fb0ff", .12], [1, "#9fb0ff", 0]]) +
  '<radialGradient id="lkEdge" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#1a1430" stop-opacity="0"/><stop offset="1" stop-color="#1a1430" stop-opacity=".42"/></radialGradient>';

const cloud = (x, y, s, o = .9) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="#fff" opacity="' + o + '"><path d="M-90,20C-120,20 -120,-20 -84,-20C-76,-60 -20,-66 -4,-36C20,-60 66,-44 62,-14C100,-18 108,20 78,20Z"/></g>';
const tree = (x, y, s, c, d) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-7,0L-4,-70H5L8,0Z" fill="#6b4a30"/><circle cy="-104" r="46" fill="' + d + '"/><circle cx="-22" cy="-84" r="32" fill="' + d + '"/><circle cx="8" cy="-112" r="38" fill="' + c + '"/><circle cx="28" cy="-82" r="28" fill="' + c + '"/><path d="M-8,-124q8,-14 22,-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/></g>';
const house = (x, y, w, h, c) => '<path d="M' + x + "," + y + "h" + w + "v" + -h + "h" + -w + 'Z" fill="' + c + '"/><path d="M' + (x - 5) + "," + (y - h) + "L" + (x + w / 2) + "," + (y - h - w * .55) + "L" + (x + w + 5) + "," + (y - h) + 'Z" fill="#a9503a"/><path d="M' + (x + w * .2) + "," + (y - h * .7) + "h" + w * .2 + "v" + h * .3 + "h" + -w * .2 + "ZM" + (x + w * .6) + "," + (y - h * .7) + "h" + w * .2 + "v" + h * .3 + "h" + -w * .2 + 'Z" fill="#4f6a80"/>';
const reed = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="none" stroke-linecap="round"><path d="M0,0Q-6,-60 -20,-110M8,0Q10,-70 6,-136M16,0Q26,-50 44,-90M-8,0Q-20,-30 -44,-56" stroke="#6f8a3a" stroke-width="6"/><path d="M-20,-112L-22,-138M6,-138V-166M44,-92L50,-114" stroke="#7a4a26" stroke-width="13"/></g>';
const tufts = (x0, x1, y0, y1, count, seed) => { const r = random(seed); let d = "", o = ""; for (let i = 0; i < count; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); d += "M" + n1(x) + "," + n1(y) + "l-5,-12m5,12l1,-16m-1,16l7,-11"; if (i % 5 === 0) o += '<circle cx="' + n1(x + 16) + '" cy="' + n1(y - 6) + '" r="4.500" fill="' + ["#fff", "#f2c23a", "#d9688a"][i % 3] + '"/>'; } return '<path d="' + d + '" stroke="#5d7a30" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' + o; };
const glitter = (x0, x1, y0, y1, count, seed) => { const r = random(seed); let d = ""; for (let i = 0; i < count; i++) { const y = y0 + r() * (y1 - y0), w = 20 + (y - y0) * .22 + r() * 30; d += "M" + n1(x0 + r() * (x1 - x0)) + "," + n1(y) + "h" + n1(w); } return d; };
const ripple = (key, x0, x1, y, period, high) => { let d = "M" + x0 + "," + y; for (let x = x0; x < x1; x += period) d += "q" + period / 4 + "," + -high + " " + period / 2 + ",0t" + period / 2 + ",0"; return '<g data-s="' + key + '"><path d="' + d + "V" + 900 + "H" + x0 + 'Z" fill="url(#lkFront)"/><path d="' + d + '" fill="none" stroke="#dff3f6" stroke-width="4" opacity=".8"/></g>'; };

/* ---- the shore ---- */

const JETTY = (() => { let o = ""; for (const x of [1010, 1100, 1200, 1300]) o += '<path d="M' + (x - 9) + ",534H" + (x + 9) + "V660H" + (x - 9) + 'Z" fill="url(#lkPost)"/>'; let p = ""; for (let x = 985; x < 1345; x += 30) p += "M" + x + ",508L" + (x - 8) + ",542"; return o + '<path d="M992,506H1352V542H976Z" fill="url(#lkWood)" stroke="#5f3f26" stroke-width="3" stroke-linejoin="round"/><path d="' + p + '" stroke="#6b4526" stroke-width="2.500" opacity=".7"/><path d="M976,542H1352V554H976Z" fill="#6b4526"/><path d="M994,506v-44h16v44z" fill="url(#lkPost)"/><ellipse cx="1002" cy="462" rx="10" ry="4" fill="#c99a68"/><path d="M992,486h20M992,492h20" stroke="#f0e3c0" stroke-width="4"/>'; })();
const FENCE = (() => { let o = ""; for (let i = 0; i < 7; i++) o += '<path d="M' + (1440 + i * 26) + "," + (612 - i * 14) + "v-78l8,-12l8,12v78z" + '" fill="#fff6e2" stroke="#a58f6c" stroke-width="2.500"/>'; return '<path d="M1436,566L1626,464M1436,594L1626,492" stroke="#e6d8b8" stroke-width="11"/>' + o; })();
const BOATHOUSE = (() => { let d = ""; for (let x = 2016; x < 2350; x += 26) d += "M" + x + ",300V606"; return '<path d="M1990,612V318H2356V612Z" fill="url(#lkRed)" stroke="#5b2019" stroke-width="4"/><path d="' + d + '" stroke="#6f2a20" stroke-width="3" opacity=".65"/><path d="M1950,330L2030,198H2316L2396,330Z" fill="url(#lkRoof)" stroke="#2b3440" stroke-width="4" stroke-linejoin="round"/><path d="M1974,296H2372M1996,262H2350M2014,230H2332" stroke="#2b3440" stroke-width="3" opacity=".5"/><path d="M2150,612V430Q2210,392 2270,430V612Z" fill="#2c1a14" stroke="#fff3da" stroke-width="8"/><rect x="2120" y="344" width="180" height="42" rx="6" fill="#fff3da" stroke="#5b2019" stroke-width="3"/><text x="2210" y="375" font-size="27" font-weight="700" text-anchor="middle" fill="#5b2019" font-family="IBM Plex Sans,sans-serif">Bootshaus</text>' +
  '<g data-s="lkDent"><path d="M2002,408L2022,394L2040,402L2062,384L2084,398L2104,392L2098,420L2112,440L2096,462L2104,486L2080,494L2062,512L2040,498L2018,504L2014,478L1998,460L2010,436Z" fill="#22130e" stroke="#e0a070" stroke-width="5" stroke-linejoin="round"/><path d="M2022,394L2014,372M2104,392L2122,380M2062,512L2066,536M2112,440L2136,444" stroke="#5b2019" stroke-width="5" stroke-linecap="round"/></g>'; })();
const farShore = (x0) => '<path d="M' + x0 + ",338C" + (x0 + 200) + ",230 " + (x0 + 380) + ",240 " + (x0 + 560) + ",300C" + (x0 + 760) + ",210 " + (x0 + 1000) + ",226 " + (x0 + 1260) + ',338Z" fill="url(#lkHill1)"/>';
const SHORE = '<g data-s="lkShore"><rect x="-100" y="-560" width="2700" height="920" fill="url(#lkSky)"/><rect data-s="lkMorning" x="-100" y="-560" width="2700" height="920" fill="url(#lkDawn)"/><circle cx="1620" cy="120" r="170" fill="url(#lkSun)"/><circle cx="1620" cy="120" r="44" fill="#fff3c0"/><g data-s="lkClouds">' + cloud(260, 110, 1) + cloud(820, 60, 1.3) + cloud(1320, 170, .8) + cloud(2050, 90, 1.2) + cloud(500, -130, 1.3) + cloud(1120, -220, 1.5) + cloud(1700, -120, 1) + '</g>' +
  farShore(-300) + farShore(700) + farShore(1500) + '<path d="M-100,342C300,290 560,322 900,316C1300,306 1700,330 2600,300V372H-100Z" fill="url(#lkHill2)"/>' + [[90, 340, .5], [180, 336, .6], [860, 336, .55], [930, 340, .42], [1130, 338, .5], [1240, 336, .6]].map(([x, y, s], i) => tree(x, y, s, ["#e08a34", "#d9603c", "#e0b23c"][i % 3], ["#b5622a", "#a8402a", "#b58a24"][i % 3])).join("") +
  house(380, 340, 54, 34, "#f6e6c4") + house(446, 340, 46, 42, "#f0cfa0") + '<path d="M512,340V262H546V340Z" fill="#fbf2dc"/><path d="M506,264L529,206L552,264Z" fill="#4f6a80"/><circle cx="529" cy="282" r="8" fill="#4f6a80"/>' + house(566, 340, 60, 32, "#e9d9b0") + house(640, 340, 46, 40, "#f6e6c4") +
  '<rect x="-100" y="338" width="2700" height="560" fill="url(#lkWater)"/><path data-s="lkGlitter" d="' + glitter(0, 1400, 352, 560, 60, 7) + '" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>' +
  // the bank on the right, with fence, meadow and boathouse
  '<path d="M1290,560C1340,500 1430,470 1560,440C1800,392 2200,392 2600,400V900H1250C1240,700 1250,610 1290,560Z" fill="url(#lkGrass)"/><path d="M1292,562C1262,610 1252,700 1258,900" fill="none" stroke="#e6d6a0" stroke-width="12" opacity=".8"/>' + tree(1700, 436, 1.35, "#e08a34", "#b5622a") + tree(1862, 430, 1.1, "#e0b23c", "#b58a24") + tufts(1380, 2380, 480, 700, 70, 11) + JETTY + FENCE + BOATHOUSE +
  '<path d="M-100,560C80,520 300,540 400,592C444,620 440,680 452,900H-100Z" fill="url(#lkGrass)"/><path d="M400,592C444,620 440,680 452,900" fill="none" stroke="#e6d6a0" stroke-width="12" opacity=".8"/>' + tufts(0, 380, 590, 700, 22, 13) + '</g>';
const SHOREFRONT = '<g data-s="lkShoreFront"><clipPath id="lkBay"><path d="M404,300H1296C1262,560 1252,700 1258,900H452C440,680 444,620 404,592Z"/></clipPath><g clip-path="url(#lkBay)">' + ripple("lkRow0", 200, 1500, 596, 190, 9) + ripple("lkRow1", 200, 1500, 648, 260, 13) + '</g>' + reed(470, 668, .8) + reed(446, 700, 1) + reed(1270, 704, .9) + '</g>';

/* ---- the hill ---- */

const HILL = (() => {
  let edge = "M-80," + n1(slopeY(-80)); for (let x = -40; x <= 900; x += 20) edge += "L" + x + "," + n1(slopeY(x));
  return '<g data-s="lkHill"><rect x="-80" y="-60" width="1440" height="620" fill="url(#lkSky)"/><circle cx="1060" cy="130" r="170" fill="url(#lkSun)"/><circle cx="1060" cy="130" r="42" fill="#fff3c0"/>' + cloud(760, 120, 1.1) + cloud(1180, 220, .8) + cloud(480, 60, .8) + '<path d="M560,420C760,330 960,350 1100,390C1200,350 1300,350 1400,370V460H560Z" fill="url(#lkHill1)"/><path d="M560,440C860,400 1100,420 1400,404V470H560Z" fill="url(#lkHill2)"/>' + [[980, 424, .4], [1060, 428, .5], [1190, 424, .42]].map(([x, y, s], i) => tree(x, y, s, ["#e08a34", "#d9603c", "#e0b23c"][i], ["#b5622a", "#a8402a", "#b58a24"][i])).join("") +
    '<rect x="600" y="440" width="800" height="400" fill="url(#lkWater)"/><path d="' + glitter(860, 1290, 455, 640, 26, 17) + '" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>' +
    '<path d="' + edge + 'C912,520 880,600 900,900H-80Z" fill="url(#lkGrass)"/><path d="' + edge + '" fill="none" stroke="url(#lkTrack)" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/><path d="' + edge + '" fill="none" stroke="#7c5a38" stroke-width="3" stroke-dasharray="3 16" transform="translate(0,5)"/><path d="M904,486C890,560 874,640 890,900" fill="none" stroke="#e6d6a0" stroke-width="12" opacity=".7"/>' + tufts(0, 780, 520, 710, 40, 19) + tree(120, 262, 1.1, "#d9603c", "#a8402a") +
    '<g transform="translate(886,480)"><path d="M0,0V-96" stroke="#6b4526" stroke-width="7" stroke-linecap="round"/><path data-s="lkFlag" d="M2,-94Q26,-106 56,-92Q40,-80 56,-64Q26,-70 2,-60Z" fill="#e0533f" stroke="#8a2a1e" stroke-width="2.500" stroke-linejoin="round"/></g></g>';
})();
const HILLFRONT = '<g data-s="lkHillFront"><clipPath id="lkPool"><path d="M882,500H1400V900H892C880,700 872,600 882,500Z"/></clipPath><g clip-path="url(#lkPool)">' + ripple("lkRow2", 700, 1600, 640, 190, 10) + '</g></g>';

/* ---- inside the boathouse ---- */

const SHED = (() => {
  let p = ""; for (let x = -60; x < 1360; x += 66) p += "M" + x + ",-60V560";
  const oar = (x, r) => '<g transform="translate(' + x + ',120) rotate(' + r + ')"><path d="M0,0V300" stroke="#b98150" stroke-width="12" stroke-linecap="round"/><path d="M-16,280H16L12,380Q0,392 -12,380Z" fill="#3f93a3" stroke="#1f4f5b" stroke-width="3"/></g>';
  return '<g data-s="lkShed"><rect x="-80" y="-60" width="1440" height="640" fill="url(#lkWall)"/><path d="' + p + '" stroke="#3a251b" stroke-width="4" opacity=".6"/><path d="M-80,-60H1360V20H-80Z" fill="#3d281d"/><path d="M200,20L300,-60M980,20L1080,-60" stroke="#2b1b13" stroke-width="20"/>' +
    '<rect x="884" y="92" width="250" height="196" fill="#3a251b"/><rect x="896" y="104" width="226" height="172" fill="url(#lkDusk)"/><path d="M896,236Q960,206 1020,226T1122,214V276H896Z" fill="#3a3560"/><g fill="#fff"><circle cx="930" cy="130" r="2.500"/><circle cx="986" cy="152" r="2"/><circle cx="1060" cy="126" r="2.500"/><circle cx="1096" cy="160" r="2"/></g><path d="M1009,104V276M896,190H1122" stroke="#3a251b" stroke-width="9"/>' +
    oar(120, 4) + oar(176, -3) + '<path d="M250,150H440V162H250Z" fill="url(#lkWood)"/><path d="M270,162v16M420,162v16" stroke="#3a251b" stroke-width="7"/><g><path d="M272,150V112H304V150Z" fill="#e0533f"/><path d="M314,150V122H342V150Z" fill="#f2b632"/><path d="M352,150V106H388V150Z" fill="#4f9fc4"/><path d="M272,122H304M314,130H342M352,118H388" stroke="#fff" stroke-width="5" opacity=".7"/></g><path d="M262,230q40,60 0,110q-44,-50 0,-110M262,244q24,46 0,84" fill="none" stroke="#c9a066" stroke-width="9"/>' +
    '<path d="M-80,560H1360V800H-80Z" fill="url(#lkFloor)"/><path d="M-80,562H1360M-80,610H1360M-80,670H1360" stroke="#2b1b13" stroke-width="4" opacity=".6"/><g stroke="#8a5f3a" stroke-width="16" stroke-linecap="round"><path d="M540,548L510,640M560,548L590,640M790,548L760,640M810,548L840,640"/></g><path d="M500,546H600M750,546H850" stroke="#a9713f" stroke-width="16" stroke-linecap="round"/>' +
    '<g stroke="#e9c48c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M300,664q12,-16 24,0t20,-4M420,690q10,-14 22,-2M960,680q14,-14 26,0"/></g></g>';
})();
const SHEDFRONT = '<g data-s="lkShedFront"><path d="M470,20V70" stroke="#2b1b13" stroke-width="5"/><circle cx="470" cy="100" r="330" fill="url(#lkLamp)"/><path d="M436,92Q440,66 470,66T504,92Z" fill="#3f4a58"/><path d="M446,92H494L488,120H452Z" fill="#fff0b8" stroke="#3f4a58" stroke-width="4"/></g>';

/* ---- the lake at night: one sky, drawn twice ---- */

const TILE = 1500;
const STARS = (() => { const r = random(41), size = [3, 4.400, 6.500], list = ["", "", ""]; for (let i = 0; i < 190; i++) { const q = i % 12 === 0 ? 2 : i % 4 === 0 ? 1 : 0; list[q] += "M" + n1(r() * TILE) + "," + n1(8 + Math.pow(r(), .85) * (MIRROR - 22)) + "h.1"; }
  const one = list.map((d, i) => '<path d="' + d + '" stroke="' + ["#dfe7ff", "#fff", "#fff3c4"][i] + '" stroke-width="' + size[i] + '" stroke-linecap="round"/>').join("") + '<ellipse cx="420" cy="150" rx="520" ry="90" fill="url(#lkMilk)" transform="rotate(-16 420 150)"/><path d="M1180,70l5,13l13,5l-13,5l-5,13l-5,-13l-13,-5l13,-5ZM330,250l4,10l10,4l-10,4l-4,10l-4,-10l-10,-4l10,-4Z" fill="#fff8dc"/>';
  return '<g>' + one + '</g><g transform="translate(' + TILE + ',0)">' + one + '</g>'; })();
const shoreline = '<path d="M-80,' + MIRROR + "V330C60,290 180,330 300,344C460,316 600,352 760,350C900,322 1060,300 1200,330C1280,312 1320,316 1360,310V" + MIRROR + 'Z" fill="#141c48"/><path d="M880,346V322h8v-14l8,-10l8,10v14h8V346Z" fill="#141c48"/><g fill="#ffd98a"><rect x="838" y="338" width="7" height="7"/><rect x="860" y="334" width="7" height="8"/><rect x="924" y="336" width="7" height="8"/><rect x="960" y="332" width="7" height="7"/></g>';
const flip = (what) => '<g transform="translate(0,' + MIRROR * 2 + ') scale(1,-1)">' + what + '</g>';
const NIGHT = '<g data-s="lkNightly"><rect x="-80" y="-60" width="1440" height="' + (MIRROR + 60) + '" fill="url(#lkNight)"/><g data-s="lkUp">' + STARS + '</g><g data-s="lkLand">' + shoreline + '</g><g transform="translate(0,' + MIRROR * 2 + ') scale(1,-1)"><rect x="-80" y="-60" width="1440" height="' + (MIRROR + 60) + '" fill="url(#lkNight)"/><g data-s="lkDown">' + STARS + '</g><g data-s="lkLandDown" opacity=".8">' + shoreline + '</g></g>' +
  '<rect data-s="lkDim" x="-80" y="' + MIRROR + '" width="1440" height="460" fill="#0c1540"/><path data-s="lkRipples" d="' + glitter(-40, 1240, MIRROR + 12, 700, 54, 43) + '" stroke="#a9bdf0" stroke-width="3" stroke-linecap="round"/></g>';
const PIER = '<g data-s="lkPier"><path d="M-80,452H232V470H-80Z" fill="#3a2b3f"/><path d="M-80,452H232" stroke="#7f6a86" stroke-width="4"/><path d="M200,470V560M100,470V580M10,470V590" stroke="#2a1f33" stroke-width="16"/><circle cx="196" cy="366" r="120" fill="url(#lkLamp)"/><path d="M196,452V380" stroke="#2a1f33" stroke-width="8"/><path d="M182,380H210L206,352H186Z" fill="#fff0b8" stroke="#2a1f33" stroke-width="4"/></g>';

export const BACK = SHORE + HILL + SHED + NIGHT, FRONT = SHOREFRONT + HILLFRONT + SHEDFRONT + PIER;
export const EDGE = '<rect width="1280" height="720" fill="url(#lkEdge)" style="pointer-events:none"/>';
const goose = '<g><path d="M-34,2L-20,-3C-8,-10 8,-8 16,-4L40,-12L50,-10L40,-5L18,5C4,10 -12,8 -34,2Z" fill="#5d5a66"/><path d="M36,-13L52,-9L40,-5Z" fill="#2d2c36"/><path data-g="1" d="M-6,-4C-10,-24 -26,-36 -44,-40C-34,-24 -24,-8 8,-2Z" fill="#7d7986"/></g>';
/** Seven wild geese in a wedge, flying to the right, about 380 wide; `flapGeese(node, t)` moves their wings. */
export const GEESE = [[170, 0], [112, -38], [108, 40], [52, -74], [46, 78], [-10, -112], [-18, 116]].map(([x, y]) => '<g transform="translate(' + x + "," + y * .62 + ')">' + goose + '</g>').join("");
export const flapGeese = (node, t) => node.querySelectorAll("[data-g]").forEach((e, i) => e.setAttribute("transform", "translate(0,-3) scale(1," + Math.cos(t * 7 + i * .8).toFixed(2) + ") translate(0,3)"));

/** at(t, where, { morning 0 or 1, dent 0 or 1, mirror 0..1, go: pixels the stars have moved, pier 0 or 1 }). */
export function alive(n, calm) {
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; }, dim = (key, v) => { show(key, v > .01); n[key].setAttribute("opacity", v.toFixed(2)); };
  return (time, where, { morning = 0, dent = 0, mirror = 0, go = 0, pier = 0 } = {}) => {
    const t = calm ? 0 : time;
    show("lkShore", where === "shore"); show("lkShoreFront", where === "shore"); show("lkHill", where === "hill"); show("lkHillFront", where === "hill"); show("lkShed", where === "shed"); show("lkShedFront", where === "shed"); show("lkNightly", where === "night"); show("lkPier", where === "night" && pier);
    show("lkMorning", morning); show("lkDent", dent); n.lkClouds.setAttribute("transform", "translate(" + n1(t * 4 % 300 - 100) + ",0)"); n.lkGlitter.setAttribute("transform", "translate(" + n1(Math.sin(t * .7) * 14) + ",0)");
    [[190, 16], [260, -22], [190, 18]].forEach(([w, v], i) => n["lkRow" + i].setAttribute("transform", "translate(" + n1(((t * v) % w + w) % w - w) + "," + n1(Math.sin(t * 1.2 + i * 2) * 4) + ")"));
    n.lkFlag.setAttribute("transform", "skewY(" + n1(Math.sin(t * 4) * 7) + ")");
    if (where !== "night") return;
    dim("lkLand", 1 - mirror); dim("lkLandDown", .8 * (1 - mirror)); dim("lkRipples", .5 * Math.pow(1 - mirror, 2)); dim("lkDim", .5 * (1 - mirror)); n.lkRipples.setAttribute("transform", "translate(" + n1(Math.sin(t * .8) * 16) + ",0)");
    const x = -(((go % TILE) + TILE) % TILE); ["lkUp", "lkDown"].forEach((k) => { n[k].setAttribute("transform", "translate(" + n1(x) + ",0)"); }); n.lkDown.setAttribute("opacity", (.45 + .55 * mirror).toFixed(2)); n.lkUp.setAttribute("opacity", (.7 + .3 * mirror).toFixed(2));
  };
}
