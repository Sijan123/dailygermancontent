/*
 * Lena and Jonas as people who can act: heads that turn, eyes that look,
 * mouths that follow the sounds, arms that reach.
 *
 * Everything is inline SVG and drawn in code, like the avatars. A figure is
 * drawn facing right with its origin at the base of the neck; `dir: -1` mirrors
 * it. Props are not mirrored, or the writing on them would be backwards.
 */

import { lerp } from "./timeline.js";

const LOOKS = {
  Jonas: { skin: "#b98359", lit: "#d9a67a", shade: "#7f4f33", lip: "#9a5c4b", lipLit: "#b87560", hair: "#1d1715", hairLight: "#5a463b",
           top: "#426485", topLit: "#6384a3", topDark: "#263f58", topFar: "#395875", legs: "#343a45", brow: 3.3, size: .9, jacket: true },
  Lena: { skin: "#c58d66", lit: "#e6b48b", shade: "#8d5a3e", lip: "#a34a50", lipLit: "#c46b6c", hair: "#2a1814", hairLight: "#76503d",
            top: "#96405a", topLit: "#b9627a", topDark: "#642339", topFar: "#82374e", legs: "#30384d", brow: 2.1, size: .88, jacket: false }
};

const FACE = {
  Jonas: "M-48,-34C-50,-76 -22,-92 8,-92C42,-92 60,-68 60,-34C61,-24 58,-16 60,-4C62,8 60,22 56,34C52,52 42,67 30,76C22,81 10,81 2,77C-16,70 -36,55 -43,34C-48,20 -49,0 -48,-34Z",
  Lena: "M-48,-34C-50,-76 -22,-92 8,-92C42,-92 60,-68 60,-34C61,-24 57,-16 59,-4C61,10 56,30 49,44C42,59 32,71 23,76C17,79 8,79 2,75C-16,66 -36,48 -42,28C-48,12 -49,-6 -48,-34Z"
};
const HAIR_BACK = {
  Jonas: "M-50,14C-66,-34 -56,-104 6,-108C58,-108 70,-70 62,-40L0,-20Z",
  Lena: "M4,-112C-54,-114 -76,-70 -72,-10C-70,40 -88,70 -84,118C-82,150 -44,166 -20,148C12,130 30,80 44,40L64,-20C72,-80 50,-110 4,-112Z"
};
const HAIR_FRONT = {
  Jonas: "M-49,6C-64,-48 -54,-104 -6,-112C22,-122 72,-108 66,-44C62,-56 54,-64 40,-66C14,-60 -12,-70 -30,-48C-38,-36 -35,-14 -41,4Z",
  Lena: "M-55,30C-74,-50 -50,-113 6,-113C54,-113 74,-74 65,-18C61,-44 48,-68 22,-82C10,-54 -18,-42 -34,-26C-42,-4 -38,30 -46,66C-56,58 -58,44 -55,30Z"
};
// Locks of hair, as pairs of curves: strands are laid between the first and the second.
const LOCKS = {
  Jonas: { front: [[-51, -24, -58, -104, 16, -120, 64, -60], [-34, -42, -20, -72, 14, -72, 46, -67], 15], back: null },
  Lena: { front: [[2, -111, -62, -104, -70, -36, -51, 58], [20, -83, 2, -52, -38, -42, -46, 60], 15],
            side: [[10, -111, 50, -108, 72, -70, 65, -22], [24, -82, 40, -74, 56, -52, 62, -30], 7],
            back: [[-62, -50, -80, 0, -66, 60, -80, 128], [-34, 0, -34, 50, -30, 90, -26, 144], 13] }
};

function strands(lock, c) {
  if (!lock) return "";
  const [a, b, count] = lock;
  let out = "";
  for (let i = 0; i < count; i++) {
    const p = (i + .5) / count, wave = Math.sin(i * 2.7) * 1.6;
    const q = a.map((v, k) => (lerp(v, b[k], p) + (k > 1 && k < 6 ? wave : 0)).toFixed(1));
    // the light catches a band of them
    const lit = Math.exp(-Math.pow((p - .38) / .24, 2));
    out += '<path d="M' + q[0] + "," + q[1] + "C" + q.slice(2).join(",") + '" stroke="' + (i % 3 === 2 ? "#0d0706" : c.hairLight) +
      '" stroke-width="' + (1.1 + (i % 4) * .5) + '" opacity="' + (i % 3 === 2 ? .55 : .2 + lit * .5).toFixed(2) + '"/>';
  }
  return '<g fill="none" stroke-linecap="round">' + out + '</g>';
}

/** One finger as a tapering shape: base, bend and tip, thick at the base. */
function finger(c, [ax, ay, bx, by, tx, ty, w0, w1]) {
  const left = [], right = [], mid = [], n = (v) => v.toFixed(1);
  for (let i = 0; i <= 8; i++) {
    const p = i / 8, q = 1 - p, w = lerp(w0, w1, p) / 2;
    const x = q * q * ax + 2 * q * p * bx + p * p * tx, y = q * q * ay + 2 * q * p * by + p * p * ty;
    const dx = q * (bx - ax) + p * (tx - bx), dy = q * (by - ay) + p * (ty - by), d = Math.hypot(dx, dy) || 1;
    left.push([x + dy / d * w, y - dx / d * w]); right.unshift([x - dy / d * w, y + dx / d * w]); mid.push([x + dy / d * w * .3, y - dx / d * w * .3]);
  }
  const line = (list) => list.map(([x, y]) => n(x) + "," + n(y)).join("L"), r = n(w1 / 2);
  return '<path d="M' + line(left) + "A" + r + "," + r + " 0 0 1 " + line(right) + '" fill="' + c.skin + '" stroke="' + c.shade + '" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M' + line(mid.slice(2, 8)) + '" fill="none" stroke="' + c.lit + '" stroke-width="' + n(w1 * .32) + '" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>';
}

/*
 * Right-pointing hands, wrist at -10 and thumb on top. Rules that keep them
 * looking like hands: four fingers of different lengths with air between the
 * tips, and a thumb that leaves from the wrist, never from beside the fingers.
 */
function hands(c, id) {
  const skin = "url(#" + id + "Hand)";
  const PALM = "M-14,-10C-4,-12 8,-14 20,-12C27,-9 28,8 22,13C10,16 -4,13 -14,10Z";
  const crease = (d) => '<path d="' + d + '" fill="none" stroke="' + c.shade + '" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>';
  // the back of the hand covers the roots of the fingers, so nothing looks stuck on
  const build = (fingers, thumb, marks, thumbUnder) => {
    const t = finger(c, thumb);
    return '<path d="' + PALM + '" fill="' + c.skin + '" stroke="' + c.shade + '" stroke-width="3"/>' + (thumbUnder ? t : "") + fingers.map((q) => finger(c, q)).join("") +
      '<path d="' + PALM + '" fill="' + skin + '"/>' + (thumbUnder ? "" : t + '<ellipse cx="' + thumb[0] + '" cy="' + (thumb[1] + 2) + '" rx="8" ry="5.5" fill="' + c.skin + '"/>') + crease(marks);
  };
  return '<g transform="scale(1.18)">' +
    '<g data-k="open">' + build([[15, 10, 28, 14, 39, 17, 8, 6.4], [17, 4.5, 35, 7, 49, 8, 9, 7.2], [18, -2, 38, -3, 53, -3.5, 9.2, 7.4], [16, -8, 34, -12, 48, -14.5, 9, 7]], [0, -5, 9, -19, 22, -26, 12, 8], "M20,1L25,1M19,6L24,7M20,-5L25,-6", true) + '</g>' +
    '<g data-k="rest">' + build([[14, 9, 25, 13, 29, 21, 8.4, 6.6], [16, 4, 33, 7, 38, 18, 9.2, 7.2], [17, -2, 38, -1, 44, 12, 9.4, 7.4], [15, -8, 36, -10, 46, 2, 9.2, 7]], [2, 6, 12, 18, 21, 21, 9.5, 6.4], "M18,-5L23,-5M19,0L24,1M18,5L22,7", true) + '</g>' +
    '<g data-k="point">' + build([[15, 9, 31, 13, 21, 17, 7.6, 6.4], [17, 4, 38, 9, 25, 13, 8.2, 6.8], [18, -1, 41, 1, 28, 7, 8.4, 7], [16, -8, 36, -10, 57, -10, 8, 5.4]], [2, -5, 16, -6, 29, 0, 9.5, 6.6], "M19,-6L24,-7") + '</g>' +
    '<g data-k="hold">' + build([[13, 10, 31, 14, 22, 17, 7.6, 6.2], [15, 4, 37, 8, 27, 11.5, 8.2, 6.6], [16, -2, 39, 1, 30, 5, 8.4, 6.8], [14, -7, 37, -7, 30, -1.5, 8.2, 6.6]], [0, -7, 12, -19, 29, -17, 10, 6.6], "M16,-3L20,-3M16,3L20,3") + '</g></g>';
}

function eye(id, side, x, look) {
  return '<g transform="translate(' + x + ',-13)">' +
    '<ellipse cy="-3" rx="16" ry="11" fill="url(#' + id + 'Socket)"/>' +
    '<clipPath id="' + id + side + '"><path data-k="lid' + side + '"/></clipPath>' +
    '<g clip-path="url(#' + id + side + ')"><rect x="-14" y="-14" width="28" height="28" fill="#f1e9e1"/>' +
      '<g data-k="iris' + side + '"><circle r="5.9" fill="#26130b"/><circle r="4.9" fill="#5b3520"/><path d="M-4,1.5A4.4,4.4 0 0 0 4,1.5L0,0Z" fill="#94603a" opacity=".8"/><circle r="2.5" fill="#0a0504"/><circle cx="1.9" cy="-2.1" r="1.35" fill="#fff"/></g>' +
      '<path data-k="under' + side + '" fill="none" stroke="#2a1712" stroke-width="5" opacity=".28"/></g>' +
    '<path data-k="crease' + side + '" fill="none" stroke="' + look.shade + '" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>' +
    '<path data-k="lash' + side + '" fill="none" stroke="#1a0f0c" stroke-width="' + (look.jacket ? 2.1 : 3) + '" stroke-linecap="round"/>' +
    '<path data-k="low' + side + '" fill="none" stroke="' + look.shade + '" stroke-width="1.2" stroke-linecap="round" opacity=".8"/></g>';
}

let figures = 0;
export function figure(name, dir) {
  const c = LOOKS[name];
  const id = "lv" + name + (figures += 1);     // two scenes on one page must not share clips
  const ref = (g) => 'url(#' + id + g + ')';
  const stop = (o, col, a) => '<stop offset="' + o + '" stop-color="' + col + '"' + (a == null ? "" : ' stop-opacity="' + a + '"') + '/>';
  const defs = '<defs>' +
    // the window is in front of both of them, so light falls from the partner's side
    '<linearGradient id="' + id + 'Skin" x1="0" y1=".6" x2="1" y2=".3">' + stop(0, c.shade) + stop(.34, c.skin) + stop(.8, c.lit) + stop(1, c.skin) + '</linearGradient>' +
    '<linearGradient id="' + id + 'Under" x1="0" y1="0" x2="0" y2="1">' + stop(.62, c.shade, 0) + stop(1, c.shade, .55) + '</linearGradient>' +
    '<linearGradient id="' + id + 'Neck" x1="0" y1="0" x2="0" y2="1">' + stop(0, c.shade) + stop(.45, c.shade) + stop(1, c.skin) + '</linearGradient>' +
    '<linearGradient id="' + id + 'Hand" x1="0" y1="0" x2="0" y2="1">' + stop(0, c.lit) + stop(.5, c.skin) + stop(1, c.shade) + '</linearGradient>' +
    '<linearGradient id="' + id + 'Top" x1="0" y1=".55" x2="1" y2=".4">' + stop(0, c.topDark) + stop(.35, c.top) + stop(.8, c.topLit) + stop(1, c.top) + '</linearGradient>' +
    '<linearGradient id="' + id + 'Shirt" x1="0" y1="0" x2="1" y2="0">' + stop(0, "#aba697") + stop(.4, "#e2ddd0") + stop(1, "#f6f2e8") + '</linearGradient>' +
    '<radialGradient id="' + id + 'Socket">' + stop(0, c.shade, .5) + stop(1, c.shade, 0) + '</radialGradient>' +
    '<radialGradient id="' + id + 'Blush">' + stop(0, "#c0543c", .26) + stop(1, "#c0543c", 0) + '</radialGradient>' +
    '<radialGradient id="' + id + 'Glow">' + stop(0, "#ffe3bd", .5) + stop(1, "#ffe3bd", 0) + '</radialGradient>' +
    '<radialGradient id="' + id + 'Soft">' + stop(0, "#0d1522", .42) + stop(1, "#0d1522", 0) + '</radialGradient>' +
    '</defs>';

  const arm = (side) =>
    '<g data-k="arm' + side + '"' + '>' +
      '<g data-k="hand' + side + '">' + hands(c, id) + '</g>' +
      '<path data-k="edge' + side + '" fill="none" stroke="' + c.topDark + '" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path data-k="sleeve' + side + '" fill="none" stroke="' + (side === "F" ? c.topFar : c.top) + '" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path data-k="light' + side + '" fill="none" stroke="' + c.topLit + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>' +
      '<path data-k="fold' + side + '" fill="none" stroke="' + c.topDark + '" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>' +
      '<path data-k="cuff' + side + '" fill="none" stroke="' + c.topDark + '" stroke-width="44"/>' +
    '</g>';

  let ribs = "";
  for (let x = -84; x <= 84; x += 8) ribs += "M" + x + "," + (90 + Math.abs(x) * .2).toFixed(0) + "C" + (x * .97).toFixed(0) + ",150 " + x + ",210 " + (x * 1.03).toFixed(0) + ",276";
  const chest = c.jacket
    ? '<path d="M-18,4C-14,60 -10,160 -14,274L56,274C60,160 48,60 30,4C14,26 -4,26 -18,4Z" fill="' + ref("Shirt") + '"/>' +
      '<path d="M-20,8C-6,30 18,30 32,6" fill="none" stroke="#a9a28f" stroke-width="3"/><path d="M4,70C10,120 4,170 14,240M34,90C28,140 36,180 30,230" fill="none" stroke="#a49d8b" stroke-width="3" opacity=".5"/>' +
      '<path d="M-22,-4C-42,18 -36,52 -20,80C-14,52 -12,30 -13,8ZM28,-4C48,16 48,48 41,78C32,52 28,30 26,8Z" fill="' + c.topDark + '"/><path d="M-22,-4C-38,18 -34,48 -21,74M28,-4C45,18 45,46 40,72" fill="none" stroke="' + c.topLit + '" stroke-width="1.6" opacity=".7"/>' +
      '<path d="M-20,80C-14,150 -12,210 -15,276M41,78C54,150 58,210 55,276" fill="none" stroke="' + c.topDark + '" stroke-width="3"/>' +
      '<g fill="#d8d2c2" stroke="' + c.topDark + '"><circle cx="-23" cy="124" r="3.4"/><circle cx="-21" cy="176" r="3.4"/><circle cx="-22" cy="228" r="3.4"/></g>'
    : '<path d="' + ribs + '" fill="none" stroke="' + c.topDark + '" stroke-width="1.7" opacity=".38"/>' +
      '<path d="M-28,-2C-14,26 24,28 34,0L42,8C30,42 -18,42 -36,10Z" fill="' + c.topDark + '"/><path d="M-34,8C-18,38 28,40 40,8" fill="none" stroke="' + c.topLit + '" stroke-width="2" opacity=".7"/>' +
      '<path d="M-98,262C-50,276 40,276 90,262L92,276C40,288 -50,288 -102,276Z" fill="' + c.topDark + '" opacity=".75"/>';

  const back = defs +
    '<g data-k="body">' +
      '<path data-k="legs" fill="none" stroke="' + c.legs + '" stroke-width="82" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path data-k="legslit" fill="none" stroke="#8794ab" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/>' +
      '<g data-k="hairback"><path d="' + HAIR_BACK[name] + '" fill="' + c.hair + '"/>' + strands(LOCKS[name].back, c) + '</g>' +
      '<path d="M-21,-52H25C24,-24 26,-8 32,6C14,28 -8,28 -28,6C-20,-10 -20,-28 -21,-52Z" fill="' + ref("Neck") + '"/>' +
      '<path d="M14,-22C12,-4 6,8 2,16" fill="none" stroke="' + c.shade + '" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>' +
      '<path d="M-94,82C-94,34 -54,18 -27,0C-8,22 16,22 32,0C56,14 82,28 87,76C96,140 86,200 90,274C40,286 -50,286 -100,274C-92,200 -100,140 -94,82Z" fill="' + ref("Top") + '"/>' +
      chest +
      '<path d="M-60,92C-44,120 -50,150 -36,176M78,88C64,108 70,130 60,150M-84,212C-60,222 -44,238 -30,240M84,206C72,220 66,226 60,240" fill="none" stroke="' + c.topDark + '" stroke-width="4" stroke-linecap="round" opacity=".45"/>' +
      '<ellipse cx="-40" cy="240" rx="80" ry="50" fill="' + ref("Soft") + '"/>' +
      '<g data-k="print"></g></g>';

  const m = c.jacket;
  const head =
    '<g data-k="head">' +
      '<g data-k="ear"><path d="M-6,-15C-17,-22 -24,-8 -18,7C-15,19 -5,21 -1,11Z" fill="' + c.skin + '"/><path d="M-7,-10C-16,-13 -18,-2 -14,7M-7,-3C-12,-2 -12,5 -8,8" fill="none" stroke="' + c.shade + '" stroke-width="1.9" stroke-linecap="round"/>' +
        (m ? "" : '<circle cx="-11" cy="20" r="3.2" fill="#e2b45c"/><circle cx="-10" cy="19" r="1.1" fill="#fff3cf"/>') + '</g>' +
      '<path d="' + FACE[name] + '" fill="' + ref("Skin") + '"/><path d="' + FACE[name] + '" fill="' + ref("Under") + '"/>' +
      '<g data-k="features">' +
        '<ellipse cx="-22" cy="17" rx="20" ry="15" fill="' + ref("Blush") + '"/><ellipse cx="32" cy="17" rx="14" ry="14" fill="' + ref("Blush") + '"/>' +
        '<ellipse cx="28" cy="7" rx="14" ry="9" fill="' + ref("Glow") + '"/><ellipse cx="8" cy="-50" rx="30" ry="18" fill="' + ref("Glow") + '" opacity=".7"/>' +
        eye(id, "N", -17, c) + eye(id, "F", 24, c) +
        '<path data-k="browN" fill="' + c.hair + '" opacity=".88"/><path data-k="browF" fill="' + c.hair + '" opacity=".88"/>' +
        '<g data-k="nose"><path d="M4,-20C7,-6 5,6 1,13C1,20 7,20 11,18C11,8 11,-6 9,-20Z" fill="' + c.shade + '" opacity=".33"/>' +
          '<path d="M11,-14C13,-4 15,4 15,10" fill="none" stroke="' + c.lit + '" stroke-width="4" stroke-linecap="round" opacity=".8"/><ellipse cx="14" cy="11" rx="4" ry="3" fill="#ffe9cf" opacity=".5"/>' +
          '<path d="M1,12C-1,18 3,20 6,18C10,21 16,21 20,15" fill="none" stroke="' + c.shade + '" stroke-width="2" stroke-linecap="round"/><path d="M5,17.5C7,16 9,16.5 10,18.4M15,18.2C16,17 18,16.6 19,16.6" fill="none" stroke="#4a251a" stroke-width="2.1" stroke-linecap="round"/></g>' +
        '<g data-k="mouthpos">' +
          '<path data-k="smileline" fill="none" stroke="' + c.shade + '" stroke-width="1.8" stroke-linecap="round"/>' +
          '<path data-k="lips" fill="' + c.lip + '"/><path data-k="lowlip" fill="none" stroke="' + c.lipLit + '" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
          '<clipPath id="' + id + 'M"><path data-k="mouthclip"/></clipPath>' +
          '<path data-k="mouth" fill="#35100f" stroke="#54241f" stroke-width="1.3" stroke-linejoin="round"/>' +
          '<g clip-path="url(#' + id + 'M)"><ellipse data-k="tongue" rx="10" ry="5" fill="#b3575a"/><rect data-k="teeth" x="-16" y="-10" width="32" height="11" rx="3" fill="#efe8dd"/></g>' +
          '<path d="M-7,15Q0,18 7,15" fill="none" stroke="' + c.shade + '" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>' +
        '</g>' +
      '</g>' +
      '<g data-k="hairfront"><path d="' + HAIR_FRONT[name] + '" fill="' + c.shade + '" opacity=".4" transform="translate(1,5)"/><path d="' + HAIR_FRONT[name] + '" fill="' + c.hair + '"/>' +
        strands(LOCKS[name].front, c) + strands(LOCKS[name].side, c) + '</g><g data-k="hat"></g>' +
    '</g>';

  return {
    back: '<g data-f="' + name + '">' + back + head + '</g>',
    armF: '<g data-f="' + name + '">' + arm("F") + '</g>',
    armN: '<g data-f="' + name + '">' + arm("N") + '</g>',
    dir, name
  };
}

// upper arm and forearm; the far arm points away from us, so it is drawn shorter
const REACH = { N: [138, 128], F: [102, 104] };

function elbow(sx, sy, hx, hy, UPPER, FORE) {
  const dx = hx - sx, dy = hy - sy;
  const d = Math.max(30, Math.min(Math.hypot(dx, dy), UPPER + FORE - 2));
  const a = Math.acos((UPPER * UPPER + d * d - FORE * FORE) / (2 * UPPER * d));
  const base = Math.atan2(dy, dx);
  // the elbow hangs below the line from shoulder to hand
  return [sx + Math.cos(base + a) * UPPER, sy + Math.sin(base + a) * UPPER];
}

/**
 * Changes what somebody wears while the scene runs. `top` is { top, topLit, topDark, topFar } or null for
 * their own; `print` is drawn on the chest (middle about 0,150) and `hat` on the head (its brim at about y -62, 130 wide).
 */
export function dress(root, name, { top, print = "", hat = "" }) {
  const c = Object.assign({}, LOOKS[name], top), all = (q, f) => root.querySelectorAll('[data-f="' + name + '"] ' + q).forEach(f), own = LOOKS[name];
  all('linearGradient[id$="Top"] stop', (e, i) => e.setAttribute("stop-color", [c.topDark, c.top, c.topLit, c.top][i % 4]));
  const map = { [own.top]: c.top, [own.topLit]: c.topLit, [own.topDark]: c.topDark, [own.topFar]: c.topFar };
  all('[data-k="body"] [stroke],[data-k="body"] [fill],[data-k^="edge"],[data-k^="sleeve"],[data-k^="light"],[data-k^="fold"],[data-k^="cuff"]', (e) => ["stroke", "fill"].forEach((a) => {
    const key = "own" + a; if (e.dataset[key] == null) e.dataset[key] = e.getAttribute(a) || "";
    if (map[e.dataset[key]]) e.setAttribute(a, map[e.dataset[key]]);
  }));
  all('[data-k="print"]', (e) => { e.innerHTML = print; }); all('[data-k="hat"]', (e) => { e.innerHTML = hat; });
}

/** Binds a drawn figure to its nodes and returns the function that poses it. */
export function puppet(root, fig) {
  const k = {}, look = LOOKS[fig.name];
  root.querySelectorAll('[data-f="' + fig.name + '"]').forEach((g) => {
    g.querySelectorAll("[data-k]").forEach((n) => {
      // each hand has its own copy of the grips
      const hand = n.closest('[data-k="handN"],[data-k="handF"]');
      const key = hand && hand !== n ? n.dataset.k + hand.dataset.k.slice(-1) : n.dataset.k;
      k[key] = n;
    });
  });
  const set = (key, name, value) => k[key].setAttribute(name, value);
  const f = (n) => n.toFixed(2);

  /**
   * p: x y sit lean tilt turn lookX lookY brow frown smile eyes
   *    handN handF (relative to the neck, towards the partner is +x) gripN gripF
   *    mouth [open wide round]
   * Returns where the hands ended up, in scene coordinates, and the angle of
   * each forearm in degrees, before mirroring: { N: [x, y, angle], F: ... }.
   */
  return function pose(p) {
    const place = (extra) => "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + fig.dir + ",1)" + (extra || "");
    const lean = "rotate(" + f(p.lean) + ",0,270)";
    set("body", "transform", place(lean));
    // hips to knees to floor: straight down standing, folded sitting
    const legs = "M-4,286L" + f(lerp(-4, 170, p.sit)) + "," + f(lerp(500, 305, p.sit)) + "L" +
      f(lerp(-4, 160, p.sit)) + "," + f(lerp(760, 560, p.sit));
    set("legs", "d", legs);
    set("legslit", "d", legs);
    set("legslit", "transform", "translate(" + f(lerp(14, 0, p.sit)) + "," + f(lerp(0, -22, p.sit)) + ")");

    const turn = p.turn, size = " translate(0,60) scale(" + look.size + ") translate(0,-60)";
    set("head", "transform", place(lean + "translate(4,-92) rotate(" + f(p.tilt) + ",0,60)" + size));
    set("hairback", "transform", "translate(4,-92) rotate(" + f(p.tilt * .7) + ",0,60)" + size + " translate(" + f(-turn * 5) + ",0)");
    set("hairfront", "transform", "translate(" + f(turn * 3 - 2) + ",0)");
    set("ear", "transform", "translate(" + f(-42 + turn * 14) + ",2)");
    set("features", "transform", "translate(" + f(4 + turn * 17) + "," + f(p.lookY * 3) + ")");
    set("nose", "transform", "translate(" + f(turn * 6) + ",0)");

    ["N", "F"].forEach((s) => {
      const rx = s === "N" ? 11.5 : 9.6;
      const ry = Math.max(0.3, 6.8 * p.eyes);
      const top = "C" + f(-rx * .55) + "," + f(-ry * 1.25) + " " + f(rx * .4) + "," + f(-ry * 1.35) + " " + f(rx) + ",0";
      const low = "C" + f(rx * .5) + "," + f(ry * .85 + .6) + " " + f(-rx * .5) + "," + f(ry * .95 + .6) + " " + f(-rx) + ",1.5";
      set("lid" + s, "d", "M" + f(-rx) + ",1.5" + top + low + "Z");
      set("lash" + s, "d", "M" + f(-rx - .8) + ",1.5" + top);
      set("under" + s, "d", "M" + f(-rx) + ",2.5" + top);
      set("low" + s, "d", "M" + f(rx) + ",0" + low);
      // the fold above the eye flattens as the lid comes down
      set("crease" + s, "d", "M" + f(-rx + 1) + ",-3.5C" + f(-rx * .5) + "," + f(-7 - ry * .75) + " " + f(rx * .5) + "," + f(-7 - ry * .8) + " " + f(rx) + ",-4");
      set("iris" + s, "transform", "translate(" + f(p.lookX * 4) + "," + f(p.lookY * 2.8 - .6) + ")");
      const x = s === "N" ? -17 : 24, inner = s === "N" ? 1 : -1, b = look.brow;
      const y = -34 - p.brow * 5.5;
      const inY = y + 2 + p.frown * 4.5, outY = y + 4 - p.frown * 1.5;
      const inX = x + inner * 12, outX = x - inner * 15, midX = x - inner * 4;
      set("brow" + s, "d", "M" + f(inX) + "," + f(inY - b) + "Q" + f(midX) + "," + f(y - 5 - b) + " " + f(outX) + "," + f(outY) +
        "Q" + f(midX) + "," + f(y - 3 + b) + " " + f(inX) + "," + f(inY + b) + "Q" + f(inX + inner * 2) + "," + f(inY) + " " + f(inX) + "," + f(inY - b) + "Z");
    });

    const [open, wide, round] = p.mouth;
    const w = 15 + wide * 3 - round * 5.5 + Math.max(0, p.smile) * 3.5;
    const corner = -p.smile * 3.2, h = open * 12;
    const top = p.smile * 2 - h * .2, low = top + h * 1.7 + p.smile * 2 * Math.min(1, open * 3);
    const gap = "M" + f(-w + 1) + "," + f(corner) + "Q0," + f(top) + " " + f(w - 1) + "," + f(corner) + "Q0," + f(low + .8) + " " + f(-w + 1) + "," + f(corner) + "Z";
    const y0 = top * .5 + corner * .5, y1 = low * .5 + corner * .5;
    const full = look.jacket ? 3.6 : 5;
    set("mouthpos", "transform", "translate(" + f(5 + turn * 2) + "," + f(41 + open) + ")");
    set("lips", "d", "M" + f(-w - 1) + "," + f(corner) + "C" + f(-w * .5) + "," + f(y0 - full) + " -4," + f(y0 - full - 1.5) + " 0," + f(y0 - full) +
      "C4," + f(y0 - full - 1.5) + " " + f(w * .5) + "," + f(y0 - full) + " " + f(w + 1) + "," + f(corner) +
      "C" + f(w * .5) + "," + f(y1 + full * 1.7) + " " + f(-w * .5) + "," + f(y1 + full * 1.7) + " " + f(-w - 1) + "," + f(corner) + "Z");
    set("lowlip", "d", "M" + f(-w * .35) + "," + f(y1 + full * .75) + "Q0," + f(y1 + full * .95) + " " + f(w * .4) + "," + f(y1 + full * .7));
    set("mouth", "d", gap);
    set("mouthclip", "d", gap);
    set("teeth", "opacity", open > .2 ? 1 : 0);
    set("teeth", "y", f(top - 9));
    set("tongue", "cy", f(y1 + 2));
    set("tongue", "opacity", open > .35 ? 1 : 0);
    // the crease from nose to mouth, only there when the cheeks lift
    set("smileline", "d", "M" + f(-w - 1) + ",-17Q" + f(-w - 9) + ",-7 " + f(-w - 6) + "," + f(corner + 2));
    set("smileline", "opacity", f(Math.max(0, Math.min(.6, p.smile * .6))));

    const out = {};
    [["N", -70, 66], ["F", 66, 62]].forEach(([s, sx0, sy0]) => {
      const a = (p.lean * Math.PI) / 180;
      const sx = sx0 * Math.cos(a) - (sy0 - 270) * Math.sin(a);
      const sy = 270 + sx0 * Math.sin(a) + (sy0 - 270) * Math.cos(a);
      let [UPPER, FORE] = REACH[s];
      let [hx, hy] = p["hand" + s];
      const d = Math.hypot(hx - sx, hy - sy), max = UPPER + FORE - 3;
      if (d > max) { hx = sx + ((hx - sx) * max) / d; hy = sy + ((hy - sy) * max) / d; }
      /* A hand near the body means an arm pointing partly at us, so it is drawn
         shorter. At full length the elbow would fold into a sharp V. */
      const near = Math.max(.7, Math.min(1, Math.hypot(hx - sx, hy - sy) / .82 / (UPPER + FORE)));
      UPPER *= near; FORE *= near;
      const [ex, ey] = elbow(sx, sy, hx, hy, UPPER, FORE);
      const ang = Math.atan2(hy - ey, hx - ex);
      const wx = hx - Math.cos(ang) * 10, wy = hy - Math.sin(ang) * 10;
      set("arm" + s, "transform", place());
      // along the forearm, so many units back from the wrist
      const back = (d) => [wx - Math.cos(ang) * d, wy - Math.sin(ang) * d];
      const [cx, cy] = back(29), [c0x, c0y] = back(20), [c1x, c1y] = back(3);
      // cloth goes round an elbow in a curve
      const soft = 30 / UPPER, soft2 = 30 / FORE;
      const sleeve = "M" + f(sx) + "," + f(sy) + "L" + f(lerp(ex, sx, soft)) + "," + f(lerp(ey, sy, soft)) + "Q" + f(ex) + "," + f(ey) + " " +
        f(lerp(ex, wx, soft2)) + "," + f(lerp(ey, wy, soft2)) + "L" + f(cx) + "," + f(cy);
      set("edge" + s, "d", sleeve);
      set("sleeve" + s, "d", sleeve);
      set("sleeve" + s, "transform", "translate(2,-2.5)");
      set("light" + s, "d", sleeve);
      set("light" + s, "transform", "translate(6,-9)");
      // creases gather on the inside of the elbow
      const bx = (sx + wx) / 2 - ex, by = (sy + wy) / 2 - ey, bl = Math.hypot(bx, by) || 1, ux = bx / bl, uy = by / bl;
      set("fold" + s, "d", [-.16, 0, .16].map((o) => {
        const px = o < 0 ? lerp(ex, sx, -o) : lerp(ex, wx, o), py = o < 0 ? lerp(ey, sy, -o) : lerp(ey, wy, o);
        return "M" + f(px + ux * 17) + "," + f(py + uy * 17) + "Q" + f(px + ux * 6 + 3) + "," + f(py + uy * 6) + " " + f(px - ux * 3) + "," + f(py - uy * 3);
      }).join(""));
      set("cuff" + s, "d", "M" + f(c0x) + "," + f(c0y) + "L" + f(c1x) + "," + f(c1y));
      let grip = p["grip" + s] || "open";
      if (grip === "open" && hy > 188) grip = "rest";     // an idle hand on the lap curls
      const flat = grip === "open" ? .55 : grip === "rest" ? .35 : 1;      // and lies flatter than the arm
      set("hand" + s, "transform", "translate(" + f(hx) + "," + f(hy) + ") rotate(" + f((ang * 180 / Math.PI) * flat) + ")");
      // "none" is for a hand inside something
      ["open", "rest", "point", "hold"].forEach((g) => { k[g + s].style.display = g === grip ? "" : "none"; });
      out[s] = [p.x + fig.dir * hx, p.y + hy, ang * 180 / Math.PI];
    });
    return out;
  };
}
