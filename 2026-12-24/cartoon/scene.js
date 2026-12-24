/*
 * Die Kartenzeichnerin und der Fuchs.
 *
 * The map is the story: every dot is a place where the fox sat, and in the snow
 * the same dots, the other way round, lead Ida home.
 */

import { toon, toonPuppet, fox, foxPuppet, FOX_ASLEEP } from "../../engine/toons.js";
import { track } from "../../engine/timeline.js";
import * as place from "../../engine/places/cabin.js";

export const gaps = { 1: 2.6, 2: .7, 3: .6, 4: .5, 5: 2.7, 6: .7, 7: .7, 8: 2.7, 9: .7, 10: .7, 11: .7, 12: 1.4, 13: 2.7, 14: .6, 15: .8, 16: 1.3, 17: .8 };
export const tail = 3.6;
export const extras = [];
export const words = [
  ["die Karte, die Karten", "map, maps"], ["der Fuchs", "fox"], ["der Punkt", "dot"], ["der Bach", "stream"], ["der Zaun", "fence"],
  ["näher kommen", "to come closer"], ["jeden Tag", "every day"], ["den Weg zeigen", "to show the way"], ["Du musst keine Angst haben.", "You don't have to be afraid."]
];

const IDA = { size: .92, skin: "#e9b995", blush: "#d97b62", hair: "#d9d4cb", style: "bun", glasses: true, coat: "#4f7a5c", dark: "#33553f", lit: "#7ba486", trim: "#e9dcc0",
              trousers: "#5b4a3f", boots: "#7a4a30", hand: "#e9b995", scarf: "#e0a63c", hat: "#b84b41", hatDark: "#8a322c" };

/* Where he sat: monday, tuesday, wednesday, and where that is on the map. */
const SPOT = { trees: [1080, 452, .52], brook: [1092, 526, .68], fence: [770, 584, .86], door: [545, 656, 1] };
const DOT = { trees: [252, -96], brook: [190, -26], fence: [6, 32], door: [-150, 78], home: [-226, 40] };

const pine = (x, y, s) => '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0,-52L-20,-16H-9L-26,12H26L9,-16H20Z" fill="#6f8a55" stroke="#4d6339" stroke-width="3" stroke-linejoin="round"/><path d="M0,12V24" stroke="#6b4a33" stroke-width="6"/></g>';
const MAP = '<g data-s="map"><rect x="-346" y="-206" width="700" height="424" rx="10" fill="#0c1430" opacity=".35"/><path d="M-352,-206Q-340,-216 -300,-210L300,-216Q350,-214 354,-190L350,196Q346,214 300,210L-310,216Q-350,212 -354,190Z" fill="#f6e8c6"/><path d="M-352,-206Q-340,-216 -300,-210L300,-216Q350,-214 354,-190L350,196Q346,214 300,210L-310,216Q-350,212 -354,190Z" fill="none" stroke="#c9ad74" stroke-width="5"/><path d="M-116,-212V212M116,-214V210" stroke="#d9c391" stroke-width="3"/>' +
  '<g data-s="ink"><path d="M150,-200C190,-140 100,-90 146,-30C190,30 120,100 160,206" fill="none" stroke="#7fb4c6" stroke-width="26" stroke-linecap="round"/><path d="M150,-190C186,-140 100,-90 146,-30C186,30 122,100 158,196" fill="none" stroke="#b9dbe4" stroke-width="7" stroke-linecap="round"/>' +
    pine(222, -132, 1) + pine(282, -140, 1.15) + pine(314, -84, 1) + pine(210, -70, .8) + pine(300, -20, .9) + pine(-250, -120, .8) + pine(-60, -130, .9) +
    '<path d="M-40,70L60,84M-40,88L60,102M-34,58V104M8,62V110M52,70V116" stroke="#9a7048" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M-284,80V14L-226,-34L-168,14V80Z" fill="#c98a4a" stroke="#7d4c2a" stroke-width="5" stroke-linejoin="round"/><path d="M-298,22L-226,-40L-154,22" fill="none" stroke="#8c3f33" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<g transform="translate(-296,-160)"><circle r="26" fill="none" stroke="#a5834b" stroke-width="3"/><path d="M0,-32L7,0L0,32L-7,0Z" fill="#a5834b"/></g></g>' +
  '<g data-s="white"><path d="M-352,-206Q-340,-216 -300,-210L300,-216Q350,-214 354,-190L350,196Q346,214 300,210L-310,216Q-350,212 -354,190Z" fill="#fbfcff" opacity=".94"/><path d="M-300,120Q-200,90 -90,126T140,110T320,130M-300,-110Q-180,-140 -40,-104T300,-130" fill="none" stroke="#d3deee" stroke-width="8" stroke-linecap="round"/><text y="62" font-size="190" font-weight="700" text-anchor="middle" fill="#b9c7df" font-family="IBM Plex Sans,sans-serif">?</text></g>' +
  '<path data-s="trail" fill="none" stroke="#c4472f" stroke-width="6" stroke-dasharray="2 15" stroke-linecap="round"/>' +
  Object.keys(DOT).map((k) => '<g data-s="dot' + k + '"><circle r="24" fill="#ffd27c" opacity=".55"/><circle r="12" fill="#c4472f"/><circle cx="-3" cy="-4" r="3.500" fill="#fff" opacity=".7"/></g>').join("") + '</g>';

const DAY = '<g data-s="day" transform="translate(640,74)"><rect x="-150" y="-34" width="300" height="68" rx="16" fill="#fffdf8" stroke="#c4472f" stroke-width="5"/><path d="M-150,-14V-18Q-150,-34 -134,-34H134Q150,-34 150,-18V-14Z" fill="#c4472f"/><text data-s="dayname" y="23" font-size="32" font-weight="700" text-anchor="middle" fill="#1f2a3c" font-family="IBM Plex Sans,sans-serif"></text></g>';
const LANTERN = '<g data-s="lantern"><circle cy="22" r="230" fill="url(#cbGlow)"/><path d="M-10,6Q0,-12 10,6" fill="none" stroke="#3a3028" stroke-width="4"/><path d="M-13,8H13L16,40H-16Z" fill="#fff0b8" stroke="#3a3028" stroke-width="4" stroke-linejoin="round"/><path d="M0,34C-7,26 -2,20 0,13C3,20 7,26 0,34Z" fill="#ff9d2e"/></g>';
const SCROLL = '<g data-s="scroll"><path d="M-30,-20H30V18H-30Z" fill="#fbfcff" stroke="#c9ad74" stroke-width="3"/></g>';
const PENCIL = '<g data-s="pencil"><path d="M-4,-34H4V6L0,16L-4,6Z" fill="#e0a63c" stroke="#7a4a30" stroke-width="2"/><path d="M-4,6H4L0,16Z" fill="#3a2a1a"/></g>';
const EYES = '<g data-s="eyes"><g fill="#ffd95e"><ellipse cx="-13" rx="8" ry="10"/><ellipse cx="15" rx="8" ry="10"/></g><ellipse cx="-12" rx="2" ry="7.500" fill="#201510"/><ellipse cx="16" rx="2" ry="7.500" fill="#201510"/></g>';

export function draw() {
  return '<defs>' + place.PAINT + '</defs><g data-s="world">' + place.OUTSIDE + place.WOODS + place.INSIDE +
      '<g data-s="asleep">' + FOX_ASLEEP + '</g><g data-s="prints"></g><g data-s="desk">' + place.DESK + '</g>' +
      '<g data-s="ida">' + toon("Ida", IDA) + '</g><g data-s="foxwrap">' + fox() + '</g>' + PENCIL + SCROLL + '<g data-s="puff" fill="#fff"><circle r="10"/><circle cx="13" cy="-6" r="7"/></g>' + LANTERN + EYES + place.WOODS_FRONT + place.SNOWFALL +
      '<g data-s="label"></g></g><rect x="0" y="0" width="1280" height="720" fill="url(#cbEdge)" style="pointer-events:none"/><rect data-s="dim" width="1280" height="720" fill="#141b28"/>' + MAP + DAY +
    '<rect data-s="cut" width="1280" height="720" fill="#0c1430"/>';
}

/** What you hear besides the voices. */
export const sounds = (T) => {
  const at = T.at, end = T.end, steps = (name, from, to, every, volume) => { const l = []; for (let t = from; t < to; t += every) l.push([name, t, volume]); return l; };
  const thursday = at(8) - .7, woods = at(10, 2), homeward = at(13) - .35, inside = at(16) - .8, meet = at(12, 7) - .2;
  return {
    beds: [["birds", 0, thursday, .16], ["wind", 0, thursday, .05], ["brook", at(5) - .5, at(5, 7) - .15, .2], ["wind", thursday, woods, .15], ["wind", woods, homeward, .2], ["wind", homeward, inside, .12],
      ["brook", at(13, 3), at(13, 7), .12], ["fire", inside, T.duration, .45], ["wind", inside, T.duration, .035]],
    cues: [["pencil", .4, .3], ["pencil", at(1, 3) - .15, .16], ["grass", at(3) - .15, .3], ["grass", at(3) + .25, .25], ["yap", at(4, 1) - .25, .4], ["paws", at(4, 1) + .1, .4], ["paws", at(4, 1) + .5, .3],
      ["page", at(4, 5), .3], ["pencil", at(4, 6), .25], ["dot", at(4, 8), .4], ["page", at(6), .3], ["dot", at(6, 1), .4], ["dot", at(6, 6), .4], ...steps("grass", at(7) - .35, at(7) + .4, .38, .3),
      ...steps("snow", at(8, 7), at(8, 7) + 1.1, .42, .32), ...steps("snow", at(9, 4), at(9, 4) + 1.4, .42, .32), ...steps("snow", woods + .1, at(11) - .1, .42, .34), ["paper", at(11) - .3, .4], ["page", at(11, 4), .3],
      ...steps("snow", meet + .1, meet + 1.4, .3, .16), ...steps("snow", homeward + .2, at(13, 12), .42, .3), ...["trees", "brook", "fence", "door"].map((_, i) => ["dot", [homeward + .1, at(13, 4) + .2, at(13, 6) + .2, at(13, 6) + 2.2][i], .32]),
      ["page", at(14, 1), .3], ["door", at(15, 2) - .1, .5], ...steps("paws", at(15, 12), at(15, 12) + 1.3, .42, .3), ["pencil", at(16, 3), .2], ["page", at(16, 6), .3], ["dot", at(16, 7), .45], ["purr", at(17) - .6, .3], ["purr", end(17) + .6, .4]]
  };
};

export function stage(svg, T, api) {
  const n = {};
  svg.querySelectorAll("[data-s]").forEach((e) => { n[e.dataset.s] = e; });
  const at = T.at, end = T.end, f = (x) => x.toFixed(2);
  const between = (t, a, b) => t >= a && t < b;
  const show = (key, on) => { n[key].style.display = on ? "" : "none"; };

  /* The places, one after the other. */
  const thursday = at(8) - .7, woods = at(10, 2), homeward = at(13) - .35, inside = at(16) - .8;
  const where = (t) => (t >= inside ? "in" : t >= woods && t < homeward ? "woods" : "out");
  const cuts = [thursday, woods, homeward, inside];

  /* The fox. */
  const [tr, br, fe, dr] = [SPOT.trees, SPOT.brook, SPOT.fence, SPOT.door];
  const tuesday = at(5) - .5, wednesday = at(5, 7) - .15, meet = at(12, 7) - .2;
  const go = [at(13, 4) + .2, at(13, 6) + .2, at(13, 10)], enter = at(15, 12) - .1;
  const foxAt = track(tr, [[at(4, 1), [1250, 440, .5], 1.3], [tuesday, br, 0], [wednesday, fe, 0], [thursday, [1500, 440, .5], 0],
    [woods, [1330, 640, .95], 0], [meet, [960, 640, .95], 1.5], [homeward, tr, 0], [homeward + .1, br, go[0] - homeward + .3], [go[0] + .35, fe, 1.1], [go[1] + .5, dr, 1.6],
    [enter, [300, 634, .96], 1.2], [enter + 1.2, [252, 618, .85], .5]]);
  const moving = track(0, [[at(4, 1), 1, .15], [at(4, 1) + 1.3, 0, 0], [meet, .9, .1], [meet + 1.4, 0, .2], [homeward, .8, 0], [go[0] + .3, 0, .1], [go[0] + .36, .9, .1], [go[1] + .4, 0, .1], [go[1] + .5, .9, .1], [go[1] + 2.1, 0, .2], [enter, .8, .2]]);
  const sits = [[0, at(4, 1)], [tuesday, thursday], [at(14) - .1, enter - .1]];
  const foxNose = track(0, [[at(3), -8, .3], [at(4), 0, .2], [at(7), -6, .4], [at(7, 5), 4, .5], [at(14), -14, .4], [at(14, 5), -20, .4], [at(15, 7), -8, .4], [enter, 6, .4]]);
  const foxTilt = track(0, [[at(3, 2), 9, .4], [at(4), 0, .2], [at(5, 9), 6, .4], [at(7, 1), 12, .5], [at(8) - 1, 0, .4], [at(14, 6), 8, .4], [at(15), 0, .4]]);

  /* Ida. */
  const deskX = 520, ida = {
    x: track(424, [[at(3) - .2, 462, .7], [at(4, 3), 424, .6], [at(7) - .4, 556, 1], [thursday, 400, 0], [at(8, 7), 470, 1.2], [at(9, 4), 560, 1.4],
      [woods, 380, 0], [meet + 1.2, 470, 1], [homeward, 1330, 0], [homeward + .1, 1225, go[0] - homeward + .5], [go[0] + .7, 960, 1.2], [go[1] + .8, 770, 1.8], [at(15) - .3, 372, 1.5], [inside, 330, 0], [at(17) - .7, 570, 1]]),
    y: track(640, [[at(7) - .4, 650, 1], [thursday, 650, 0], [woods, 650, 0], [homeward, 470, 0], [homeward + .1, 510, go[0] - homeward + .5], [go[0] + .7, 575, 1.2], [go[1] + .8, 650, 1.8], [at(15) - .3, 632, 1.4], [inside, 648, 0]]),
    size: track(1, [[homeward, .58, 0], [homeward + .1, .66, go[0] - homeward + .5], [go[0] + .7, .82, 1.2], [go[1] + .8, 1, 1.8]]),
    step: track(0, [[at(3) - .2, .7, .1], [at(3) + .4, 0, .2], [at(4, 3), .7, .1], [at(4, 3) + .5, 0, .1], [at(7) - .4, .8, .1], [at(7) + .4, 0, .2], [thursday, 0, 0], [at(8, 7), .8, .1], [at(8, 7) + 1, 0, .2], [at(9, 4), .9, .1],
      [woods, .75, 0], [at(11) - .2, 0, .4], [meet + 1.2, .8, .1], [meet + 2, 0, .2], [homeward, .85, 0], [go[1] + 2.4, 0, .3], [at(15) - .3, .9, .1], [at(15) + 1, 0, .2], [inside, 0, 0], [at(17) - .7, .8, .1], [at(17) + .2, 0, .2]]),
    lean: track(6, [[at(3) - .2, 0, .4], [at(3), 6, .4], [at(4, 3), 6, .4], [at(7) - .4, 2, .3], [at(7), 13, .6], [thursday, 0, 0], [at(9), 6, .4], [woods, 9, 0], [at(11), 0, .4], [at(12, 3), 8, .5], [homeward, 5, 0], [at(14), 3, .4], [at(15), 0, .4], [inside, 7, 0], [at(17) - .7, 2, .3], [at(17) + .1, 16, .6]]),
    tilt: track(7, [[at(1, 4), -3, .5], [at(1, 9), 6, .5], [at(2, 3), -5, .3], [at(3), 4, .3], [at(4, 3), 7, .4], [at(5), -4, .3], [at(7), 7, .5], [thursday, 0, 0], [at(8, 4), 8, .5], [at(9), -5, .3], [woods, 6, 0], [at(11), 8, .3], [at(11, 9), -6, .3], [at(12, 3), 4, .3], [at(14), -4, .3], [at(14, 5), 9, .4], [at(15, 7), 6, .4], [inside, 7, 0], [at(17), 9, .5]]),
    lookX: track(.4, [[at(2, 3), 1, .2], [at(4, 4), .4, .3], [at(5), 1, .2], [at(8, 3), .2, .3], [at(8, 6), 1, .3], [at(11), .3, .2], [at(11, 9), -1, .2], [at(11, 11), 1, .3], [homeward, .8, 0], [inside, .4, 0], [at(17) - .7, 1, .2]]),
    lookY: track(1, [[at(1, 4), .2, .3], [at(1, 10), 1, .3], [at(2, 3), 0, .2], [at(4, 4), 1, .3], [at(5), 0, .2], [at(7), .5, .3], [thursday, 0, 0], [woods, .5, 0], [at(11), 1, .2], [at(11, 9), 0, .2], [at(14), .8, .3], [inside, 1, 0], [at(17), .9, .3]]),
    brow: track(0, [[at(2, 3), 1, .2], [at(3), .8, .3], [at(4), 1, .15], [at(4, 4), .2, .4], [at(5, 8), 1.1, .3], [at(7), .5, .4], [thursday, .3, 0], [at(9), 1, .3], [at(12, 3), 1.4, .2], [homeward, .5, 0], [at(14), 1.5, .2], [at(15), .5, .4], [inside, .3, 0], [at(17), .8, .3]]),
    worry: track(0, [[at(4), .5, .2], [at(4, 4), 0, .3], [at(8, 3), .9, .5], [at(12, 7), 0, .3], [homeward, 0, 0]]),
    smile: track(.6, [[at(2, 3), .5, .3], [at(3), 1, .3], [at(4), .1, .2], [at(4, 5), .6, .4], [at(5, 8), 1, .4], [at(8), .3, .3], [at(8, 4), -.5, .4], [at(9), -.2, .3], [at(11), -.7, .3], [at(12, 3), 0, .3], [at(12, 7), 1, .3], [at(14), .8, .3], [at(14, 5), 1.1, .3], [inside, .8, 0], [at(17), 1.1, .4]]),
    eyes: track(1, [[at(12, 3), 1.15, .2], [homeward, 1, 0], [end(17) + .4, .1, .5], [end(17) + 1.4, 1, .4]]),
    near: track([74, 58], [[at(2, 3), [60, 74], .4], [at(3) - .1, [20, 92], .35], [at(4, 4), [74, 58], .5], [at(5), [20, 92], .4], [at(7), [82, 60], .6], [at(8) - 1, [14, 94], .4], [thursday, [14, 94], 0], [at(9), [60, 60], .4], [at(9, 4), [40, 86], .4],
      [woods, [66, 60], 0], [at(11, 5), [76, 40], .4], [at(12), [60, 74], .5], [homeward, [20, 94], 0], [at(14), [84, 20], .3], [at(14, 6), [86, 56], .4], [at(15), [16, 92], .4], [at(15, 2), [74, 40], .4], [at(15, 7), [-66, 56], .3], [inside, [74, 58], 0], [at(17) - .7, [20, 92], .4], [at(17), [88, 52], .5]]),
    far: track([52, 74], [[at(3) - .1, [84, -46], .35], [end(3), [26, 92], .5], [at(4, 4), [52, 74], .5], [at(5), [24, 92], .4], [at(7), [50, 82], .5], [thursday, [24, 92], 0], [at(9) - .4, [80, 36], .4], [woods, [82, 26], 0], [homeward, [82, 30], 0], [at(15), [70, 60], .4], [inside, [52, 74], 0], [at(17) - .7, [24, 92], .4]])
  };

  const camera = track([640, 360, 1], [
    [0, [640, 360, 1], 0], [at(1) - .6, [420, 420, 1.55], 2.6], [at(2) - .15, [640, 360, 1.02], 0], [at(2, 6), [1010, 380, 2.1], 2], [at(3) - .3, [540, 420, 1.6], 0], [at(4) - .2, [1040, 390, 1.8], 0], [at(4, 4) - .1, [470, 440, 1.6], 0],
    [tuesday, [1000, 440, 1.75], 0], [wednesday, [760, 470, 1.6], 0], [at(7) - .5, [680, 460, 1.5], 0], [at(7, 5), [690, 470, 1.62], 1.6], [thursday, [640, 360, 1], 0], [at(8, 7), [700, 390, 1.15], 2.4], [at(9) - .1, [540, 420, 1.6], 0],
    [woods, [640, 380, 1.08], 0], [at(11) - .1, [430, 430, 1.55], 0], [at(12) - .5, [700, 420, 1.12], 0], [at(12, 3), [760, 420, 1.2], 1.4], [meet + .8, [740, 440, 1.25], 1.2],
    [homeward, [960, 440, 1.5], 0], [go[0] + .4, [860, 460, 1.42], 1.2], [go[1] + .4, [560, 440, 1.3], 1.8], [at(14) - .1, [650, 450, 1.5], 0], [at(15) - .4, [470, 430, 1.35], .8], [at(15, 7), [430, 470, 1.5], 1.5],
    [inside, [640, 380, 1.05], 0], [at(16, 4), [430, 420, 1.5], 1.6], [at(17) - .9, [700, 440, 1.25], 0], [end(17) + .3, [640, 370, 1.02], 3]
  ]);

  /* The big map: [from, to]. In the corner on the way home. */
  const map = track(0, [[at(4, 5), 1, .4], [end(4) + .5, 0, .35], [at(6), 1, .4], [end(6) + .1, 0, .3], [at(11, 4), 1, .4], [at(11, 9) - .1, 0, .3], [at(14, 1), 1, .4], [at(14, 5) - .25, 0, .35], [at(16, 6), 1, .45], [end(16) + .35, 0, .4]]);
  const corner = track(0, [[homeward + .2, 1, .4], [at(14) - .4, 0, .3]]);
  const dots = { trees: at(4, 8), brook: at(6, 1), fence: at(6, 6), door: go[1] + 2, home: at(16, 7) };
  const back = { trees: homeward, brook: go[0], fence: go[1], door: go[1] + 2 };      // when each lights up again
  const day = track(0, [[at(2) - .1, 1, .3], [at(3) - .4, 0, .3], [tuesday + .1, 1, .3], [at(6) - .3, 0, .3], [at(8) - .3, 1, .3], [at(9) - .3, 0, .3]]);
  const door = track(0, [[at(15, 2), 1, .8]]);
  const cut = track(0, cuts.flatMap((c) => [[c - .3, 1, .28], [c + .02, 0, .45]]));
  const labels = [
    { at: at(2, 5), text: "der Fuchs", x: 1040, y: 380, up: true, scale: 1 },
    { at: wednesday - 1.72, text: "der Bach", x: 985, y: 552, up: false },
    { at: at(5, 13), text: "der Zaun", x: 862, y: 480, up: true }
  ];

  const poseIda = toonPuppet(svg, "Ida", IDA), poseFox = foxPuppet(svg), alive = place.alive(n, api.calm);
  /* Prints in the snow, each there from the moment the paw or boot has left it. */
  const prints = [];
  for (let t = homeward + .1, side = 1; t < go[1] + 2.2; t += .17, side = -side) {
    const [x, y, s] = foxAt(t);
    if (moving(t) > .2) prints.push([t + .15, '<ellipse cx="' + f(x + 24 * s) + '" cy="' + f(y + side * 4 * s) + '" rx="' + f(6 * s) + '" ry="' + f(3 * s) + '"/>']);
  }
  for (let t = homeward + .1, side = 1; t < at(15) + 1; t += .3, side = -side) {
    if (ida.step(t) > .2) prints.push([t + .2, '<ellipse cx="' + f(ida.x(t) + 8) + '" cy="' + f(ida.y(t) + side * 7 * ida.size(t)) + '" rx="' + f(15 * ida.size(t)) + '" ry="' + f(6 * ida.size(t)) + '"/>']);
  }
  let printed = -1;
  const order = ["trees", "brook", "fence", "door", "home"];
  const nearer = (t, list) => list.some(([a, b]) => between(t, a, b));

  return function render(t) {
    const w = where(t), snow = t >= thursday && w === "out" ? 1 : 0, dark = w === "out" ? (t >= homeward ? 1 : t >= at(9) - .15 ? .55 : 0) : 0;
    const walk = Math.max(0, t - woods) * 95 - Math.max(0, t - at(11) + .1) * 95;
    alive(t, w, { snow, dark, walk, falling: t >= thursday && w !== "in" ? 1 : 0, open: door(t) });
    const [cx, cy, z] = api.calm ? [640, 360, 1] : camera(t), hw = 640 / z, hh = 360 / z;
    const x = Math.max(hw, Math.min(1280 - hw, cx)), y = Math.max(hh, Math.min(720 - hh, cy));
    n.world.setAttribute("transform", "translate(640,360) scale(" + z.toFixed(4) + ") translate(" + f(-x) + "," + f(-y) + ")");

    /* Ida */
    const p = api.life("Ida", ida, t);
    p.stride = t * 7.5; p.hat = t >= thursday && w !== "in" ? 1 : 0;
    p.dir = between(t, homeward, at(15, 7)) ? -1 : 1;
    // by the desk she draws: the pencil hand is never quite still
    const drawing = !api.calm && (t < at(2, 3) || between(t, at(4, 5), end(4) + .3) || between(t, inside, end(16)));
    if (drawing) { p.near = [p.near[0] + Math.sin(t * 6) * 7, p.near[1] + Math.sin(t * 9) * 3]; }
    if (between(t, at(3), end(3))) p.far = [p.far[0] + Math.sin(t * 9) * 14, p.far[1]];
    const s = p.size;
    n.ida.setAttribute("transform", s === 1 ? "" : "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + f(s) + ") translate(" + f(-p.x) + "," + f(-p.y) + ")");
    const h = poseIda(p), real = ([a, b]) => [p.x + (a - p.x) * s, p.y + (b - p.y) * s];
    const put = (key, [a, b], extra) => n[key].setAttribute("transform", "translate(" + f(a) + "," + f(b) + ")" + (extra || ""));
    show("desk", t < thursday || w === "in"); put("desk", [w === "in" ? 426 : deskX, w === "in" ? 652 : 644], " scale(1.16)");
    const pencil = t < at(2, 3) || between(t, at(4, 4), at(5) - .6) || between(t, inside, at(17) - .8);
    show("pencil", pencil); put("pencil", [h.near[0] + 14, h.near[1] + 2], " rotate(28)");
    show("lantern", t >= at(9) - .15 && w !== "in"); put("lantern", real([h.far[0] + 12 * p.dir, h.far[1] + 10]), " scale(" + f(s) + ")");
    show("scroll", between(t, at(11) - .3, at(12) - .4)); put("scroll", [h.near[0] + 26, h.near[1] - 6], " rotate(-8)");

    const cold = t >= thursday && w !== "in", puff = (t % 2.6) / 1.5;
    show("puff", cold && !api.calm && puff < 1); n.puff.setAttribute("opacity", f(.55 * (1 - puff)));
    put("puff", [p.x + p.dir * s * (52 + p.lean * 2.4 + puff * 34), p.y - s * (232 + puff * 16)], " scale(" + f(s * p.dir * (.5 + puff)) + "," + f(s * (.5 + puff)) + ")");
    const left = w === "out" && t >= homeward ? prints.filter((q) => q[0] <= t).length : 0;
    if (left !== printed) { printed = left; n.prints.innerHTML = '<g fill="#7f93c4" opacity=".75">' + prints.filter((q) => left && q[0] <= t).map((q) => q[1]).join("") + '</g>'; }

    /* the fox */
    const [fx, fy, fs] = foxAt(t), gone = t >= enter + 1.65 || (between(t, thursday, meet)) || (t >= at(4, 1) + 1.3 && t < tuesday);
    show("foxwrap", !gone);
    n.foxwrap.setAttribute("opacity", f(Math.min(1, Math.max(0, (enter + 1.65 - t) / .4))));
    const blink = Math.abs(Math.sin(t * .9 + 1)) > .995 ? 0 : 1, right = between(t, at(4, 1), at(4, 1) + 1.4) || between(t, at(14) - .1, at(15) + .2);
    poseFox({ x: fx, y: fy, size: fs, dir: right ? 1 : -1, step: moving(t), stride: t * (between(t, at(4, 1), at(5)) ? 15 : 9), sit: nearer(t, sits) ? 1 : 0, nose: foxNose(t), tilt: foxTilt(t), eyes: blink, wag: Math.sin(t * 3) * .6, smile: t > at(7) ? .8 : .2 });
    show("eyes", between(t, at(12, 1), meet + .5)); put("eyes", [1050 - Math.max(0, t - meet) * 120, 436 + Math.max(0, t - meet) * 90], " scale(1.4," + (Math.sin(t * 2.3) > .97 ? .1 : 1.4) + ")");
    show("asleep", w === "in"); put("asleep", [790, 654], " scale(1.1)");
    if (w === "in") n.breath.setAttribute("transform", "scale(1," + (1 + Math.sin(t * 1.7) * .018).toFixed(3) + ")");

    /* the map and the days */
    const m = map(t), c = corner(t), k = Math.max(m, c);
    show("map", k > .01); show("dim", m > .01); n.dim.setAttribute("opacity", f(m * .55)); n.map.setAttribute("opacity", f(k));
    put("map", c > .01 ? [222, 146 - (1 - c) * 40] : [640, 366 + (1 - m) * 40], " scale(" + (c > .01 ? .56 : 1.42) + ") rotate(-1)");
    const blank = between(t, at(11), at(12)); show("white", blank); show("ink", !blank);
    let trail = "";
    order.forEach((key, i) => {
      const since = homewardLit(t, key), on = !blank && since >= 0;
      show("dot" + key, on);
      if (!on) return;
      const [a, b] = DOT[key], pop = Math.min(1, since / .3);
      put("dot" + key, [a, b], " scale(" + f((1.7 - .7 * pop) * (since < 6 ? 1 + Math.sin(t * 5) * .08 : 1)) + ")");
      trail += (i ? "L" : "M") + a + "," + b;
    });
    n.trail.setAttribute("d", trail.includes("L") ? trail : ""); show("trail", !blank);
    const d = day(t); show("day", d > .01); n.day.setAttribute("opacity", f(d));
    const name = t >= at(8) - .4 ? "Donnerstag" : t >= wednesday ? "Mittwoch" : t >= tuesday ? "Dienstag" : "Montag";
    if (n.dayname.textContent !== name) n.dayname.textContent = name;
    const black = cut(t); show("cut", black > .01); n.cut.setAttribute("opacity", f(black));

    const label = labels.find((l) => between(t, l.at, l.at + 1.7));
    n.label.innerHTML = label ? api.label(label, t - label.at, z, 1.7) : "";
  };

  /* Seconds since a dot was drawn, or lit up again on the way home. */
  function homewardLit(t, key) { return between(t, homeward, at(14) - .1) && back[key] != null ? t - back[key] : t - dots[key]; }
}
