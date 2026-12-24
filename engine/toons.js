/*
 * People and animals for the daily cartoon: simple, round, whole figures.
 *
 * Every story brings its own people, so a scene passes a look with each name:
 *   { size, skin, blush, hair, style: "bun|long|short|tails", coat, dark, lit, trim,
 *     trousers, boots, hand, scarf, hat, hatDark, glasses: true, buttons }
 * A figure stands with its feet at 0,0 and faces right; `dir: -1` turns it round.
 * At size 1 it is about 330 units tall, a child is about .7. Arms are one curved
 * sleeve with a round hand, so there are no elbows and fingers to go wrong.
 */

const f = (x) => x.toFixed(1);

export function toon(name, c) {
  const line = ' stroke="' + c.dark + '" stroke-width="3" stroke-linejoin="round"';
  const leg = (s) => '<g data-t="leg' + s + '"><path data-t="shin' + s + '" fill="none" stroke="' + c.trousers + '" stroke-width="30" stroke-linecap="round"/></g><g data-t="boot' + s + '"><path d="M-17,-30H15V-12C26,-12 34,-8 34,2H-17Z" fill="' + c.boots + '"/><path d="M-20,-34H18V-22H-20Z" fill="' + c.trim + '"/><path d="M-18,0H35V6H-18Z" fill="#2b2320"/></g>';
  const arm = (s) => '<g data-t="arm' + s + '"><path data-t="sleeve' + s + 'e" fill="none" stroke="' + c.dark + '" stroke-width="37" stroke-linecap="round"/><path data-t="sleeve' + s + '" fill="none" stroke="' + (s === "F" ? c.dark : c.coat) + '" stroke-width="31" stroke-linecap="round"/>' +
    '<g data-t="hand' + s + '"><path d="M-6,-13C6,-18 26,-15 27,0C26,14 6,17 -6,13Z" fill="' + c.hand + '" stroke="#0003" stroke-width="2"/><path d="M4,-11C6,-22 17,-22 17,-11" fill="' + c.hand + '" stroke="#0003" stroke-width="2"/><rect x="-13" y="-16" width="11" height="32" rx="5" fill="' + c.dark + '"/></g></g>';
  const eye = (x) => '<g transform="translate(' + x + ',-6)"><g data-t="eye' + (x < 20 ? "N" : "F") + '"><ellipse rx="9.5" ry="11.5" fill="#fff" stroke="#0002" stroke-width="1.5"/><g data-t="pupil' + (x < 20 ? "N" : "F") + '"><circle r="5.6" fill="#2c1b14"/><circle cx="1.8" cy="-2.2" r="1.9" fill="#fff"/></g></g></g>';
  const hairBack = c.style === "long" ? '<path d="M-44,-20C-66,20 -62,70 -48,104C-30,116 -4,108 4,92C-10,60 -8,30 0,0Z" fill="' + c.hair + '"/>'
    : c.style === "tails" ? '<path d="M-44,8C-82,2 -96,34 -86,66C-70,74 -46,52 -40,28Z" fill="' + c.hair + '"/><circle cx="-47" cy="17" r="8" fill="' + c.scarf + '"/>'
    : c.style === "bun" ? '<circle data-t="bun" cx="-46" cy="-46" r="27" fill="' + c.hair + '"/><path data-t="bunline" d="M-62,-54C-52,-66 -36,-62 -34,-48M-64,-42C-54,-36 -46,-38 -42,-46" fill="none" stroke="#0002" stroke-width="3"/>' : "";
  const hairFront = c.style === "short" ? '<path d="M-54,-16C-58,6 -52,22 -44,28C-38,14 -38,-2 -34,-16Z" fill="' + c.hair + '"/>'
    : '<path d="M-54,-16C-56,14 -52,34 -42,40C-36,18 -32,0 -20,-18Z" fill="' + c.hair + '"/><path d="M-30,-18C-8,-10 20,-12 44,-20L48,-8C40,-14 24,-6 6,-10C-6,-6 -22,-6 -32,-8Z" fill="' + c.hair + '"/>';
  return '<g data-toon="' + name + '"><ellipse data-t="shadow" rx="62" ry="10" fill="#6f86ad" opacity=".35"/><g data-t="all">' +
    leg("F") + arm("F") + '<g data-t="body">' +
      '<path d="M-38,-226C-56,-190 -62,-120 -62,-84C-30,-72 34,-72 62,-84C62,-120 54,-190 36,-226C14,-238 -18,-238 -38,-226Z" fill="' + c.coat + '"' + line + '/>' +
      '<path d="M-56,-88C-60,-130 -50,-196 -36,-222C-30,-170 -34,-120 -28,-80C-40,-82 -50,-85 -56,-88Z" fill="' + c.dark + '" opacity=".35"/><path d="M40,-206C50,-170 54,-130 54,-96" fill="none" stroke="' + c.lit + '" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M14,-226V-76" stroke="' + c.dark + '" stroke-width="3"/><g fill="' + c.scarf + '"><circle cx="24" cy="-184" r="5"/><circle cx="25" cy="-150" r="5"/><circle cx="25" cy="-116" r="5"/></g><path d="M-62,-92C-30,-80 34,-80 62,-92V-78C34,-66 -30,-66 -62,-78Z" fill="' + c.trim + '"/>' +
    '</g><g data-t="head">' + hairBack +
      '<circle r="56" fill="' + c.skin + '"/><path d="M-54,14C-44,56 30,72 52,22C40,46 -20,50 -54,14Z" fill="#7a3c22" opacity=".14"/>' +
      '<g data-t="face"><ellipse cx="-12" cy="18" rx="12" ry="9" fill="' + c.blush + '" opacity=".5"/><ellipse cx="46" cy="18" rx="9" ry="9" fill="' + c.blush + '" opacity=".5"/>' + eye(6) + eye(38) +
        '<path data-t="browN" fill="none" stroke="' + c.hair + '" stroke-width="5" stroke-linecap="round"/><path data-t="browF" fill="none" stroke="' + c.hair + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M24,4C32,6 34,15 25,16" fill="none" stroke="#7a3c22" stroke-width="3" stroke-linecap="round" opacity=".65"/><path data-t="mouth" fill="#6b1f22" stroke="#6b2a22" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path data-t="tongue" fill="#dd7a76"/></g>' + hairFront +
      '<path d="M-57,-10C-64,-58 -28,-78 8,-72C40,-68 58,-44 52,-18C40,-40 18,-46 -4,-40C-24,-36 -44,-30 -46,4Z" fill="' + c.hair + '"/><path d="M-44,-28C-34,-52 -8,-62 14,-58M-46,-14C-36,-38 -14,-48 8,-48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25"/>' +
      (c.glasses ? '<g fill="none" stroke="#4b3a30" stroke-width="3.6"><circle cx="9" cy="-5" r="16.5"/><circle cx="43" cy="-5" r="14.5"/><path d="M25,-7Q27,-10 29,-7M-8,-7L-46,-12"/></g>' : "") +
      '<g data-t="hat"><path d="M-60,-18C-62,-74 -30,-92 4,-90C40,-88 60,-62 58,-22Z" fill="' + c.hat + '"/><path d="M-34,-26C-38,-60 -24,-80 -8,-88M0,-26C-2,-60 0,-78 4,-90M30,-26C34,-56 26,-76 14,-88" fill="none" stroke="' + c.hatDark + '" stroke-width="3" opacity=".7"/><rect x="-64" y="-36" width="126" height="24" rx="12" fill="' + c.hat + '" stroke="' + c.hatDark + '" stroke-width="3"/><circle cx="2" cy="-98" r="15" fill="' + c.scarf + '"/><circle cx="6" cy="-102" r="6" fill="#fff" opacity=".45"/></g>' +
    '</g><g data-t="scarf"><path d="M-38,-236C-14,-222 22,-222 42,-236L44,-216C20,-200 -18,-200 -42,-216Z" fill="' + c.scarf + '"/><path d="M-26,-216L-34,-160L-12,-158L-8,-212Z" fill="' + c.scarf + '"/><path d="M-32,-170L-13,-168M-38,-218C-14,-204 22,-204 42,-218" stroke="#0002" stroke-width="3" fill="none"/></g>' +
    leg("N") + '<g data-t="skirt"><path d="M-62,-100C-30,-88 34,-88 62,-100L62,-84C34,-72 -30,-72 -62,-84Z" fill="' + c.coat + '"/><path d="M-62,-92C-30,-80 34,-80 62,-92V-78C34,-66 -30,-66 -62,-78Z" fill="' + c.trim + '"/></g>' + arm("N") + '</g></g>';
}

function parts(root) {
  const k = {};
  root.querySelectorAll("[data-t]").forEach((e) => { k[e.dataset.t] = e; });
  return k;
}

/**
 * Returns pose(p). p: x y dir; step 0..1 how much it walks, stride the phase;
 * hop (up), lean, tilt; near far: mittens, measured from the shoulder, +x ahead;
 * eyes lookX lookY brow (up) worry smile, mouth [open wide round]; hat 0 or 1 (hat and scarf).
 * Returns the mittens' places in the picture: { near: [x, y], far: [x, y] }.
 */
export function toonPuppet(svg, name, look) {
  const root = svg.querySelector('[data-toon="' + name + '"]'), k = parts(root), size = look.size;
  const set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const step = p.step || 0, ph = p.stride || 0, bob = Math.abs(Math.sin(ph)) * 7 * step, up = (p.hop || 0) + bob;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + size * p.dir + "," + size + ")");
    k.hat.style.display = p.hat ? "" : "none";
    k.scarf.style.display = p.hat ? "" : "none";
    set("shadow", "transform", "scale(" + f(1 - Math.min(.5, (p.hop || 0) / 160)) + ")");
    set("all", "transform", "translate(0," + f(-up) + ")");
    [["N", 0, -17], ["F", Math.PI, 15]].forEach(([s, o, hip]) => {
      const swing = Math.sin(ph + o) * 32 * step, lift = Math.max(0, Math.cos(ph + o)) * 20 * step;
      const fx = hip + swing + p.lean * -.2, fy = -lift + bob;
      set("shin" + s, "d", "M" + hip + ",-92Q" + f(hip + swing * .3 + lift * .9) + ",-58 " + f(fx) + "," + f(fy - 24));
      set("boot" + s, "transform", "translate(" + f(fx) + "," + f(fy - 5) + ") rotate(" + f(-swing * .35 + lift * .7) + ")");
    });
    const lean = "rotate(" + f(p.lean) + ",0,-90)";
    ["body", "skirt", "scarf"].forEach((g) => set(g, "transform", lean));
    set("head", "transform", lean + " translate(4,-272) rotate(" + f(p.tilt) + ",0,40)");
    set("face", "transform", "translate(" + f(p.lookX * 4) + "," + f(p.lookY * 4) + ")");
    ["N", "F"].forEach((s) => {
      const x = s === "N" ? 6 : 38, side = s === "N" ? -1 : 1;
      set("eye" + s, "transform", "scale(1," + f(Math.max(.08, p.eyes)) + ")");
      set("pupil" + s, "transform", "translate(" + f(p.lookX * 3.4) + "," + f(p.lookY * 4) + ")");
      const y = -26 - p.brow * 6, w = p.worry || 0;
      set("brow" + s, "d", "M" + (x - 9) + "," + f(y + 2 - side * w * 5 + (side < 0 ? w * 2 : 0)) + "Q" + x + "," + f(y - 4) + " " + (x + 9) + "," + f(y + 2 + side * w * 5));
    });
    const [open, wide, round] = p.mouth, w = 15 + wide * 4 - round * 6, sm = p.smile * 8, h = open * 19;
    set("mouth", "d", "M" + f(24 - w) + "," + f(30 - sm * .5) + "Q24," + f(30 + sm * .7 - h * .15) + " " + f(24 + w) + "," + f(30 - sm * .5) + "Q24," + f(30 + sm * .9 + h * 1.7) + " " + f(24 - w) + "," + f(30 - sm * .5) + "Z");
    set("tongue", "d", open > .3 ? "M" + f(24 - w * .5) + "," + f(30 + h * .62 + sm * .3) + "Q24," + f(30 + h * .3 + sm * .3) + " " + f(24 + w * .5) + "," + f(30 + h * .62 + sm * .3) + "Q24," + f(30 + h * .95 + sm * .5) + " " + f(24 - w * .5) + "," + f(30 + h * .62 + sm * .3) + "Z" : "M0,0");
    const out = {};
    [["N", "near", -34], ["F", "far", 32]].forEach(([s, key, sx]) => {
      const a = p.lean * Math.PI / 180, sy = -206, x0 = sx * Math.cos(a) - (sy + 90) * Math.sin(a), y0 = -90 + sx * Math.sin(a) + (sy + 90) * Math.cos(a);
      const sway = Math.sin(ph + (s === "N" ? Math.PI : 0)) * 24 * step;
      let dx = p[key][0] + sway, dy = p[key][1] - Math.abs(sway) * .2;
      const d = Math.hypot(dx, dy) || 1, len = 104;
      if (d > len) { dx *= len / d; dy *= len / d; }
      // whatever length is left over makes the sleeve sag
      const sag = Math.sqrt(Math.max(0, len * len - Math.min(d, len) ** 2)) * .75;
      const mx = x0 + dx / 2 - (dy / Math.max(d, 30)) * sag * .55, my = y0 + dy / 2 + Math.abs(dx / Math.max(d, 30)) * sag * .8;
      const path = "M" + f(x0) + "," + f(y0) + "Q" + f(mx) + "," + f(my) + " " + f(x0 + dx) + "," + f(y0 + dy);
      set("sleeve" + s, "d", path); set("sleeve" + s + "e", "d", path);
      set("hand" + s, "transform", "translate(" + f(x0 + dx) + "," + f(y0 + dy) + ") rotate(" + f(Math.atan2(y0 + dy - my, x0 + dx - mx) * 180 / Math.PI) + ")");
      out[key] = [p.x + p.dir * size * (x0 + dx), p.y + size * (y0 + dy - up)];
    });
    return out;
  };
}

/* ---- a fox ---- */

const FUR = "#d9722e", LIGHT = "#fbf1e2", DARK = "#4a2c22", SHADE = "#b4561d";
const leg = (k, back) => '<path data-t="' + k + '" fill="none" stroke="' + (back ? SHADE : FUR) + '" stroke-width="15" stroke-linecap="round"/><path data-t="' + k + 'p" fill="none" stroke="' + DARK + '" stroke-width="13" stroke-linecap="round"/>';

export function fox() {
  return '<g data-toon="fox"><ellipse data-t="shadow" rx="72" ry="9" fill="#2c3d5c" opacity=".28"/><g data-t="all">' +
    '<g data-t="walking">' + leg("l1", true) + leg("l2", true) +
      '<g data-t="tail"><path d="M0,0C-24,-22 -66,-30 -104,-10C-120,0 -126,14 -112,18C-78,30 -30,24 4,16Z" fill="' + FUR + '"/><path d="M-84,-19C-104,-14 -128,2 -118,16C-106,22 -92,22 -80,21C-90,8 -90,-8 -84,-19Z" fill="' + LIGHT + '"/></g>' +
      '<path d="M-64,-84C-54,-104 -20,-98 10,-100C40,-104 62,-100 62,-80C62,-58 40,-52 16,-52C-14,-46 -40,-44 -58,-54C-68,-62 -70,-74 -64,-84Z" fill="' + FUR + '"/><path d="M-40,-52C-14,-46 30,-50 54,-62C60,-72 62,-84 58,-92C48,-72 0,-58 -40,-52Z" fill="' + LIGHT + '"/>' + leg("l3") + leg("l4") + '</g>' +
    '<g data-t="sitting"><path data-t="tailsit" d="M-34,-6C-60,-24 -108,-30 -124,-8C-130,6 -108,8 -84,4C-60,0 -44,2 -30,4Z" fill="' + FUR + '"/><path d="M-96,-25C-116,-22 -130,-10 -124,2C-116,6 -104,6 -92,5C-100,-4 -102,-14 -96,-25Z" fill="' + LIGHT + '"/>' +
      '<path d="M8,-122C-14,-106 -46,-72 -52,-32C-56,-8 -42,2 -20,2H20C34,-20 48,-70 46,-112Z" fill="' + FUR + '"/><path d="M46,-112C52,-84 42,-46 34,-22C20,-40 16,-86 26,-116Z" fill="' + LIGHT + '"/><path d="M-46,-22C-46,-56 -10,-58 2,-32C6,-16 2,-4 -4,0" fill="none" stroke="' + SHADE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M30,-56V-20" stroke="' + FUR + '" stroke-width="16" stroke-linecap="round"/><path d="M30,-24V-4M30,-4H40" stroke="' + DARK + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14,-3H8" stroke="' + DARK + '" stroke-width="11" stroke-linecap="round"/></g>' +
    '<g data-t="head"><path data-t="ear1" d="M2,-38L22,-80L34,-32Z" fill="' + SHADE + '"/><path d="M15,-65L22,-80L27,-62Z" fill="' + DARK + '"/>' +
      '<path d="M-32,-6C-36,-36 -8,-54 18,-44C36,-38 48,-20 76,-10C82,-6 80,3 72,5C50,11 30,23 6,23C-16,23 -30,10 -32,-6Z" fill="' + FUR + '"/><path d="M76,-7C52,0 38,-6 24,-3C6,2 -2,14 -20,15C-6,25 14,24 32,18C48,11 62,9 73,5C80,2 80,-5 76,-7Z" fill="' + LIGHT + '"/>' +
      '<path d="M-24,-30L-22,-78L10,-46Z" fill="' + FUR + '"/><path d="M-23,-60L-22,-78L-8,-64Z" fill="' + DARK + '"/><path d="M-17,-40L-16,-60L-2,-46Z" fill="' + LIGHT + '"/><ellipse cx="77" cy="-8" rx="7.5" ry="6" fill="#241712"/><ellipse cx="79" cy="-10" rx="2.4" ry="1.5" fill="#fff" opacity=".7"/>' +
      '<path data-t="lip" fill="none" stroke="' + DARK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<g data-t="eye"><ellipse cx="25" cy="-17" rx="6.4" ry="8" fill="#241712"/><circle cx="27.500" cy="-20" r="2.3" fill="#fff"/></g><path data-t="lid" d="M18,-15Q25,-10 32,-15" fill="none" stroke="#241712" stroke-width="3" stroke-linecap="round"/></g></g></g>';
}

/** Asleep and curled up, on the ground at 0,0. */
export const FOX_ASLEEP = '<ellipse cy="2" rx="104" ry="10" fill="#2a1a10" opacity=".3"/><g data-s="breath"><path d="M-92,0C-104,-46 -54,-74 2,-72C60,-70 98,-40 88,-4C60,4 -60,4 -92,0Z" fill="' + FUR + '"/><path d="M-70,-40C-40,-62 20,-64 58,-44" fill="none" stroke="' + SHADE + '" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>' +
  '<path d="M20,-44L36,-78L50,-42Z" fill="' + SHADE + '"/><path d="M44,-44L66,-76L72,-36Z" fill="' + FUR + '"/><path d="M57,-63L66,-76L69,-58Z" fill="' + DARK + '"/><path d="M18,-22C16,-46 44,-54 66,-42C80,-34 92,-20 110,-8C112,0 104,4 92,4C60,6 20,4 18,-22Z" fill="' + FUR + '"/><path d="M109,-7C92,-8 76,-12 62,-6C52,0 44,4 34,3C56,6 84,6 98,4C110,3 112,-3 109,-7Z" fill="' + LIGHT + '"/><path d="M60,-22Q68,-16 76,-22" fill="none" stroke="#241712" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="109" cy="-6" rx="7" ry="5.5" fill="#241712"/>' +
  '<path d="M-92,-6C-80,-34 -30,-26 6,-14C30,-6 60,-2 70,6C50,16 -70,16 -92,-6Z" fill="' + FUR + '"/><path d="M22,-9C40,-4 62,-2 70,6C60,11 40,12 20,12C30,6 30,-2 22,-9Z" fill="' + LIGHT + '"/>';

/** pose(p): x y dir size step stride; sit 0 or 1, nose (degrees, + is down), eyes, wag, tilt. */
export function foxPuppet(svg) {
  const root = svg.querySelector('[data-toon="fox"]'), k = parts(root);
  const set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const st = p.step || 0, ph = p.stride || 0, up = Math.abs(Math.sin(ph)) * 7 * st, sit = p.sit > .5;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")");
    k.walking.style.display = sit ? "none" : ""; k.sitting.style.display = sit ? "" : "none";
    set("all", "transform", "translate(0," + f(-up) + ")");
    [["l1", 44, 0], ["l3", 36, Math.PI], ["l2", -44, Math.PI], ["l4", -52, 0]].forEach(([key, hx, o]) => {
      const sw = Math.sin(ph + o) * 28 * st, lift = Math.max(0, Math.cos(ph + o)) * 14 * st, x = hx + sw, y = up - lift - 6;
      const kx = hx + sw * .35 + (hx < 0 ? -7 : 3), ky = -34;
      set(key, "d", "M" + hx + ",-64L" + f(kx) + "," + ky);
      set(key + "p", "d", "M" + f(kx) + "," + ky + "L" + f(x) + "," + f(y) + "h6");
    });
    set("tail", "transform", "translate(-58,-80) rotate(" + f(-14 + (p.wag || 0) * 10 + Math.sin(ph) * 6 * st) + ")");
    set("head", "transform", "translate(" + (sit ? "30,-134" : "62,-112") + ") rotate(" + f((p.nose || 0) + (p.tilt || 0)) + ")");
    const open = p.eyes > .25;
    k.eye.style.display = open ? "" : "none"; k.lid.style.display = open ? "none" : "";
    set("lip", "d", "M74,3C62,8 52," + f(8 - (p.smile || 0) * 2) + " 44," + f(8 - (p.smile || 0) * 7));
  };
}
