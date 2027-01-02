/*
 * People and animals for the daily cartoon: simple, round, whole figures.
 *
 * Every story brings its own people, so a scene passes a look with each name:
 *   { size, skin, blush, hair, style: "bun|long|short|tails", coat, dark, lit, trim,
 *     trousers, boots, hand, scarf, hat, hatDark, glasses: true, buttons,
 *     hip: -76 hides the top of the trousers under the hem (for trousers that differ from the coat),
 *     fringe: false for a free forehead, cap: a peaked cap that is always on, moustache: a colour }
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
    : '<path d="M-54,-16C-56,14 -52,34 -42,40C-36,18 -32,0 -20,-18Z" fill="' + c.hair + '"/><path d="M-30,-18C-8,-10 20,-12 44,-20L48,-8C40,-14 24,-6 6,-10C-6,-6 -22,-6 -32,-8Z" fill="' + (c.fringe === false ? "none" : c.hair) + '"/>';
  return '<g data-toon="' + name + '"><ellipse data-t="shadow" rx="62" ry="10" fill="#6f86ad" opacity=".35"/><g data-t="all">' +
    leg("F") + arm("F") + '<g data-t="body">' +
      '<path d="M-38,-226C-56,-190 -62,-120 -62,-84C-30,-72 34,-72 62,-84C62,-120 54,-190 36,-226C14,-238 -18,-238 -38,-226Z" fill="' + c.coat + '"' + line + '/>' +
      '<path d="M-56,-88C-60,-130 -50,-196 -36,-222C-30,-170 -34,-120 -28,-80C-40,-82 -50,-85 -56,-88Z" fill="' + c.dark + '" opacity=".35"/><path d="M40,-206C50,-170 54,-130 54,-96" fill="none" stroke="' + c.lit + '" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M14,-226V-76" stroke="' + c.dark + '" stroke-width="3"/><g fill="' + c.scarf + '"><circle cx="24" cy="-184" r="5"/><circle cx="25" cy="-150" r="5"/><circle cx="25" cy="-116" r="5"/></g><path d="M-62,-92C-30,-80 34,-80 62,-92V-78C34,-66 -30,-66 -62,-78Z" fill="' + c.trim + '"/>' +
    '</g><g data-t="head">' + hairBack +
      '<circle r="56" fill="' + c.skin + '"/><path d="M-54,14C-44,56 30,72 52,22C40,46 -20,50 -54,14Z" fill="#7a3c22" opacity=".14"/>' +
      '<g data-t="face"><ellipse cx="-12" cy="18" rx="12" ry="9" fill="' + c.blush + '" opacity=".5"/><ellipse cx="46" cy="18" rx="9" ry="9" fill="' + c.blush + '" opacity=".5"/>' + eye(6) + eye(38) + '<path data-t="lids" d="M-4,-5Q6,5 16,-5M29,-5Q38,5 47,-5" fill="none" stroke="#3a2420" stroke-width="3.600" stroke-linecap="round" style="display:none"/>' +
        '<path data-t="browN" fill="none" stroke="' + c.hair + '" stroke-width="5" stroke-linecap="round"/><path data-t="browF" fill="none" stroke="' + c.hair + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M24,4C32,6 34,15 25,16" fill="none" stroke="#7a3c22" stroke-width="3" stroke-linecap="round" opacity=".65"/><path data-t="mouth" fill="#6b1f22" stroke="#6b2a22" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path data-t="tongue" fill="#dd7a76"/></g>' + hairFront +
      '<path d="M-57,-10C-64,-58 -28,-78 8,-72C40,-68 58,-44 52,-18C40,-40 18,-46 -4,-40C-24,-36 -44,-30 -46,4Z" fill="' + c.hair + '"/><path d="M-44,-28C-34,-52 -8,-62 14,-58M-46,-14C-36,-38 -14,-48 8,-48" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25"/>' +
      (c.glasses ? '<g fill="none" stroke="#4b3a30" stroke-width="3.6"><circle cx="9" cy="-5" r="16.5"/><circle cx="43" cy="-5" r="14.5"/><path d="M25,-7Q27,-10 29,-7M-8,-7L-46,-12"/></g>' : "") +
      (c.moustache ? '<g data-t="stache"><path d="M25,15C16,9 4,13 -1,24C8,28 18,26 25,21C32,26 42,28 50,23C45,12 34,9 25,15Z" fill="' + c.moustache + '" stroke="#0002" stroke-width="2"/></g>' : "") +
      (c.cap ? '<path d="M-56,-28C-66,-66 -40,-92 4,-90C46,-90 68,-68 58,-32Z" fill="' + c.cap + '"/><path d="M-50,-58C-20,-74 30,-76 58,-58" fill="none" stroke="#fff" stroke-width="4" opacity=".18"/><path d="M-57,-44C-20,-56 26,-56 59,-46L58,-26C30,-36 -20,-36 -55,-24Z" fill="' + c.dark + '"/><path d="M16,-34C44,-38 76,-34 88,-18C66,-24 40,-24 18,-22Z" fill="#1d2430"/><circle cx="30" cy="-52" r="8" fill="#e8c35c"/>' : "") +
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
 * eyes lookX lookY brow (up) worry smile, mouth [open wide round]; hat 0 or 1 (hat and scarf), scarf 1 (without the hat);
 * asleep 1 draws closed eyes as two curves once eyes is near 0.
 * Returns the mittens' places in the picture: { near: [x, y], far: [x, y] }.
 */
export function toonPuppet(svg, name, look) {
  const root = svg.querySelector('[data-toon="' + name + '"]'), k = parts(root), size = look.size;
  const set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const step = p.step || 0, ph = p.stride || 0, bob = Math.abs(Math.sin(ph)) * 7 * step, up = (p.hop || 0) + bob;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + size * p.dir + "," + size + ")");
    k.hat.style.display = p.hat ? "" : "none";
    k.scarf.style.display = p.hat || p.scarf ? "" : "none";
    set("shadow", "transform", "scale(" + f(1 - Math.min(.5, (p.hop || 0) / 160)) + ")");
    set("all", "transform", "translate(0," + f(-up) + ")");
    [["N", 0, -17], ["F", Math.PI, 15]].forEach(([s, o, hip]) => {
      const swing = Math.sin(ph + o) * 32 * step, lift = Math.max(0, Math.cos(ph + o)) * 20 * step;
      const fx = hip + swing + p.lean * -.2, fy = -lift + bob;
      set("shin" + s, "d", "M" + hip + "," + (look.hip || -92) + "Q" + f(hip + swing * .3 + lift * .9) + ",-58 " + f(fx) + "," + f(fy - 24));
      set("boot" + s, "transform", "translate(" + f(fx) + "," + f(fy - 5) + ") rotate(" + f(-swing * .35 + lift * .7) + ")");
    });
    const lean = "rotate(" + f(p.lean) + ",0,-90)";
    ["body", "skirt", "scarf"].forEach((g) => set(g, "transform", lean));
    set("head", "transform", lean + " translate(4,-272) rotate(" + f(p.tilt) + ",0,40)");
    set("face", "transform", "translate(" + f(p.lookX * 4) + "," + f(p.lookY * 4) + ")");
    const shut = !!p.asleep && p.eyes < .16; k.lids.style.display = shut ? "" : "none";
    ["N", "F"].forEach((s) => {
      k["eye" + s].style.display = shut ? "none" : "";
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

/* ---- a hedgehog ---- */

const BACK = "#7a563d", BACKDARK = "#4d3324", CREAM = "#f3dcb9";
const prickles = (rx, ry, from, to, count, depth) => {
  let d = "";
  for (let i = 0; i <= count * 2; i++) {
    const a = (from + (to - from) * i / (count * 2)) * Math.PI / 180, k = i % 2 ? 1 + depth : 1;
    d += (i ? "L" : "M") + f(Math.cos(a) * rx * k) + "," + f(Math.sin(a) * ry * k);
  }
  return d;
};
export const LEAVES = { red: ["#c4472f", "#8d2c1d"], yellow: ["#f0b93a", "#b57d1c"], brown: ["#b0713a", "#754521"] };
/** An autumn leaf, about 44 long, its stalk at 0,0. */
export const leafShape = ([tone, dark]) => '<path d="M0,0L-3,-10C-20,-8 -22,-20 -15,-24C-22,-32 -12,-38 -8,-34C-8,-42 -3,-46 0,-50C3,-46 8,-42 8,-34C12,-38 22,-32 15,-24C22,-20 20,-8 3,-10Z" fill="' + tone + '" stroke="' + dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M0,2V-40M0,-14L-12,-20M0,-14L12,-20M0,-26L-8,-32M0,-26L8,-32" stroke="' + dark + '" stroke-width="2" stroke-linecap="round" fill="none"/>';

/** Stands upright on 0,0, faces right, about 120 tall. */
export function hedgehog() {
  const foot = (k, x) => '<ellipse data-t="' + k + '" cx="' + x + '" cy="-5" rx="14" ry="7" fill="#c99768" stroke="' + BACKDARK + '" stroke-width="2"/>';
  return '<g data-toon="hedgehog"><ellipse data-t="shadow" rx="50" ry="8" fill="#141c33" opacity=".35"/><g data-t="all">' + foot("f2", 16) +
    '<path d="' + prickles(47, 52, 62, 318, 15, .17) + 'L14,-20L20,30Z" transform="translate(-6,-58)" fill="' + BACK + '" stroke="' + BACKDARK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<g transform="translate(-6,-58)" fill="none" stroke-linecap="round" stroke-width="3">' + [[-30, -26], [-38, -4], [-32, 18], [-16, -38], [-20, -14], [-22, 6], [-14, 28], [-6, -24], [-8, -2]].map(([x, y], i) => '<path d="M' + x + "," + y + "l" + f(x * .22 - 3) + "," + f(y * .2 - 3) + '" stroke="' + (i % 2 ? "#c79a6d" : BACKDARK) + '"/>').join("") + '</g>' +
    '<path d="M6,-74C32,-70 40,-40 32,-18C28,-6 6,-4 -4,-10C-14,-24 -12,-60 6,-74Z" fill="' + CREAM + '"/><path d="M-4,-10C6,-4 28,-6 32,-18C22,-14 6,-14 -8,-22Z" fill="#b98a5c" opacity=".35"/>' + foot("f1", 4) +
    '<g data-t="leaves"><g data-t="lred" transform="translate(-44,-76) rotate(-62)">' + leafShape(LEAVES.red) + '</g><g data-t="lyellow" transform="translate(-48,-46) rotate(-98)">' + leafShape(LEAVES.yellow) + '</g><g data-t="lbrown" transform="translate(-26,-100) rotate(-26)">' + leafShape(LEAVES.brown) + '</g></g>' +
    '<g data-t="arm"><path d="M10,-46L30,-40" stroke="#c99768" stroke-width="11" stroke-linecap="round"/><g data-t="ticket"><rect x="22" y="-62" width="40" height="25" rx="3" fill="#fff3cf" stroke="#c4472f" stroke-width="3" transform="rotate(-8 40 -50)"/><path d="M30,-50h22M31,-44h14" stroke="#c4472f" stroke-width="2.5"/></g><circle cx="31" cy="-40" r="7" fill="#d9ab7c"/></g>' +
    '<g data-t="head"><circle cx="-14" cy="-22" r="11" fill="#b98a5c" stroke="' + BACKDARK + '" stroke-width="2.5"/><circle cx="-13" cy="-21" r="5.500" fill="#e0a98a"/>' +
      '<path d="M-20,-8C-20,-30 4,-38 20,-28C32,-20 40,-10 54,-6C60,-3 58,6 50,8C36,12 20,20 2,18C-12,16 -20,6 -20,-8Z" fill="' + CREAM + '"/><path d="M-18,-22L-8,-40L2,-30L14,-42L18,-28C4,-34 -8,-30 -18,-14Z" fill="' + BACK + '" stroke="' + BACKDARK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<ellipse cx="6" cy="6" rx="8" ry="5" fill="#e58f6c" opacity=".55"/><circle cx="55" cy="-3" r="7" fill="#2a1a14"/><circle cx="57" cy="-5.500" r="2" fill="#fff" opacity=".8"/>' +
      '<path data-t="mouth" fill="#6b1f22" stroke="#5c3322" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g data-t="eye"><circle cx="19" cy="-10" r="7.500" fill="#2a1a14"/><circle cx="21.500" cy="-13" r="2.6" fill="#fff"/></g><path data-t="lid" d="M11,-9Q19,-3 27,-9" fill="none" stroke="#2a1a14" stroke-width="3" stroke-linecap="round"/><path data-t="brow" d="M11,-24Q19,-28 26,-23" fill="none" stroke="' + BACKDARK + '" stroke-width="3" stroke-linecap="round"/></g></g></g>';
}

/**
 * pose(p): x y dir size step stride; tilt, eyes, worry 0..1, smile, mouth [open wide round], cold (0..1, trembles),
 * arm (degrees, minus is up), ticket, red yellow brown: the leaves on its back, shadow.
 */
export function hedgehogPuppet(svg) {
  const root = svg.querySelector('[data-toon="hedgehog"]'), k = parts(root);
  const set = (key, a, v) => k[key].setAttribute(a, v), show = (key, on) => { k[key].style.display = on ? "" : "none"; };
  return function pose(p) {
    const st = p.step || 0, ph = p.stride || 0, up = Math.abs(Math.sin(ph)) * 6 * st, shake = (p.cold || 0) * Math.sin(p.time * 46) * 1.6;
    root.setAttribute("transform", "translate(" + f(p.x + shake) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")");
    set("all", "transform", "translate(0," + f(-up - (p.hop || 0)) + ") rotate(" + f(Math.sin(ph) * 5 * st + (p.lean || 0)) + ")");
    set("f1", "cy", f(-5 - Math.max(0, Math.sin(ph)) * 8 * st)); set("f2", "cy", f(-5 - Math.max(0, -Math.sin(ph)) * 8 * st));
    set("head", "transform", "translate(14,-82) rotate(" + f(p.tilt || 0) + ")");
    set("arm", "transform", "rotate(" + f((p.arm || 0) + Math.sin(ph) * 14 * st) + ",10,-46)");
    show("ticket", !!p.ticket); show("lred", !!p.red); show("lyellow", !!p.yellow); show("lbrown", !!p.brown); show("shadow", p.shadow !== 0);
    show("eye", p.eyes > .25); show("lid", p.eyes <= .25);
    set("brow", "transform", "translate(0," + f(-(p.brow || 0) * 3) + ") rotate(" + f(-(p.worry || 0) * 20) + ",19,-24)");
    const open = (p.mouth || [0])[0], sm = (p.smile == null ? .4 : p.smile) * 4;
    set("mouth", "d", "M28," + f(9 - sm * .4) + "Q36," + f(10 + sm - open * 2) + " 46," + f(6 - sm * .5) + "Q" + f(38) + "," + f(10 + sm * 1.1 + open * 17) + " 28," + f(9 - sm * .4) + "Z");
  };
}

/* ---- a whale ---- */

const HIDE = "#86a9c4", HIDEDARK = "#34557a", HIDELIT = "#c3dbea", BELLY = "#e6eef2";

/** Floats with the water line at 0,0 and faces right, about 480 long; draw the water over its lower half. `holds` is what it carries in its mouth, standing on 0,0. */
export function whale(holds = "") {
  let folds = "";
  for (let i = 0; i < 6; i++) folds += "M" + (62 + i * 6) + "," + (-34 + i * 13) + "Q" + (140 - i * 4) + "," + (-34 + i * 15) + " " + (206 - i * 15) + "," + (-42 + i * 15);
  return '<defs><radialGradient id="toonWhaleGlow"><stop offset="0" stop-color="#fff6cf"/><stop offset=".35" stop-color="#ffdc7e" stop-opacity=".7"/><stop offset="1" stop-color="#ffc24d" stop-opacity="0"/></radialGradient></defs><g data-toon="whale"><g data-t="all">' +
    '<g data-t="tail"><path d="M60,26C20,18 -6,2 -28,-22C-58,-20 -92,-36 -104,-74C-78,-84 -46,-74 -30,-52C-28,-80 -8,-106 24,-108C30,-74 16,-46 -4,-32C18,-16 44,-12 70,-14Z" fill="' + HIDE + '" stroke="' + HIDEDARK + '" stroke-width="4" stroke-linejoin="round"/><path d="M-90,-70C-70,-68 -48,-54 -34,-38M16,-98C16,-74 4,-54 -10,-42" fill="none" stroke="' + HIDELIT + '" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>' +
    '<path data-t="gullet" fill="#7a2b3c"/><circle data-t="glow" r="150" fill="url(#toonWhaleGlow)"/><g data-t="holds">' + holds + '</g>' +
    '<g data-t="jaw"><path d="M30,-50C90,-40 170,-44 226,-62C236,-10 170,58 50,70H-60C-30,40 0,-10 30,-50Z" fill="' + BELLY + '" stroke="' + HIDEDARK + '" stroke-width="4" stroke-linejoin="round"/><path d="' + folds + '" fill="none" stroke="#a9bccb" stroke-width="3.500" stroke-linecap="round"/></g>' +
    '<path d="M-262,-34C-196,-62 -150,-164 26,-168C152,-170 232,-122 230,-62C172,-44 92,-40 30,-50C6,-24 0,30 -20,72H-190C-214,30 -238,-4 -262,-34Z" fill="' + HIDE + '" stroke="' + HIDEDARK + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M-150,-110C-90,-150 -20,-156 50,-154M80,-150C110,-146 136,-138 156,-128" fill="none" stroke="' + HIDELIT + '" stroke-width="8" stroke-linecap="round" opacity=".6"/><g fill="' + HIDELIT + '" opacity=".45"><circle cx="-110" cy="-70" r="9"/><circle cx="-78" cy="-94" r="6"/><circle cx="-130" cy="-44" r="6"/><circle cx="-60" cy="-52" r="8"/></g>' +
    '<path d="M-60,-6C-40,-20 -14,-16 -6,0C-22,44 -58,66 -92,62C-88,34 -76,10 -60,-6Z" fill="' + HIDEDARK + '"/>' +
    '<ellipse cx="62" cy="-66" rx="17" ry="9" fill="#d98a86" opacity=".5"/><g data-t="eye"><ellipse cx="92" cy="-92" rx="11" ry="13" fill="#1c2433"/><circle cx="96" cy="-97" r="4.500" fill="#fff"/><circle cx="89" cy="-86" r="2" fill="#fff" opacity=".7"/></g><path data-t="lid" d="M80,-92Q92,-82 104,-92" fill="none" stroke="#1c2433" stroke-width="4" stroke-linecap="round"/><path data-t="brow" d="M78,-114Q92,-122 106,-115" fill="none" stroke="' + HIDEDARK + '" stroke-width="5" stroke-linecap="round"/>' +
    '</g></g>';
}

/** pose(p): x y dir size; open 0..1 its mouth, light 0..1 how it shines inside, eyes, brow, wag (degrees), tilt. Returns where the thing in its mouth stands, in the picture. */
export function whalePuppet(svg) {
  const root = svg.querySelector('[data-toon="whale"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const turn = (p.tilt || 0) - 15 * p.open, gape = 40 * p.open, s = p.size, rad = Math.PI / 180;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (s * p.dir).toFixed(3) + "," + s.toFixed(3) + ")");
    set("all", "transform", "rotate(" + f(turn) + ")"); set("jaw", "transform", "rotate(" + f(gape) + ",30,-50)");
    set("tail", "transform", "translate(-258,-24) rotate(" + f(-turn * .6 + (p.wag || 0)) + ")");
    const tip = (d, a) => [30 + d * Math.cos(a * rad), -50 + d * Math.sin(a * rad)], low = tip(190, gape), [hx, hy] = tip(128, gape * .86);
    set("gullet", "d", "M10,-50L220,-64L" + f(low[0]) + "," + f(low[1]) + "Z");
    k.glow.style.display = p.light > .02 && p.open > .05 ? "" : "none"; set("glow", "opacity", f(Math.min(1, p.light * p.open * 1.2))); set("glow", "transform", "translate(" + f(hx) + "," + f(hy - 30) + ") scale(" + f(.5 + p.open * .7) + ")");
    k.holds.style.display = p.open > .3 ? "" : "none"; set("holds", "transform", "translate(" + f(hx) + "," + f(hy) + ") rotate(" + f(-turn) + ")");
    const open = p.eyes > .25; k.eye.style.display = open ? "" : "none"; k.lid.style.display = open ? "none" : ""; set("brow", "transform", "translate(0," + f(-(p.brow || 0) * 4) + ")");
    const c = Math.cos(turn * rad), q = Math.sin(turn * rad);
    return [p.x + p.dir * s * (hx * c - hy * q), p.y + s * (hx * q + hy * c)];
  };
}

/* ---- a sheep ---- */

const FACE = "#54476b", FACEDARK = "#3a3050", FACELIT = "#7b6b96";
const puffs = (list, grow, tone) => '<g fill="' + tone + '">' + list.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r + grow) + '"/>').join("") + '</g>';
const FLEECE = [[-52, -84, 23], [-34, -108, 24], [-6, -116, 25], [22, -110, 24], [44, -90, 22], [46, -66, 20], [26, -52, 21], [0, -48, 22], [-26, -50, 21], [-48, -62, 21], [-4, -80, 38]];
const TUFT = [[-16, -26, 12], [0, -34, 14], [17, -29, 11]];

/** Stands with its feet on 0,0 and faces right, about 150 tall and 170 long. Its number hangs on its side and is never mirrored. */
export function sheep(name, number, tone = "#4f8fa8") {
  const legOf = (k, back) => '<path data-t="' + k + '" fill="none" stroke="' + (back ? FACEDARK : FACE) + '" stroke-width="13" stroke-linecap="round"/>';
  const eye = (k, x) => '<g transform="translate(' + x + ',-6)"><ellipse rx="11" ry="12.500" fill="#fff"/><g data-t="pupil' + k + '"><circle r="5.500" fill="#221a30"/><circle cx="1.800" cy="-2.200" r="1.800" fill="#fff"/></g><path data-t="lid' + k + '" fill="' + FACELIT + '"/><path data-t="edge' + k + '" fill="none" stroke="#221a30" stroke-width="2.800" stroke-linecap="round"/><path data-t="brow' + k + '" fill="none" stroke="#f7f1e6" stroke-width="4.500" stroke-linecap="round"/></g>';
  return '<g data-toon="' + name + '"><ellipse data-t="shadow" rx="70" ry="9" fill="#101a3a" opacity=".35"/><g data-t="all">' + legOf("l1", true) + legOf("l2", true) + legOf("l3") + legOf("l4") +
    '<g data-t="body"><circle cx="-74" cy="-84" r="14" fill="#f7f1e6" stroke="#8a80ac" stroke-width="3"/>' + puffs(FLEECE, 3, "#8a80ac") + puffs(FLEECE, 0, "#d9d2ea") + '<g transform="translate(3,-7)">' + puffs(FLEECE, -4, "#f9f4ea") + '</g>' +
      '<path d="M-44,-92q8,-10 16,0M8,-106q8,-10 16,0M30,-62q7,-8 14,0M-30,-52q7,-8 14,0" fill="none" stroke="#c3bad9" stroke-width="3.500" stroke-linecap="round"/>' +
      '<g transform="translate(-10,-78)"><g data-t="tag"><circle r="25" fill="' + tone + '" stroke="#fff" stroke-width="4"/><text y="11" font-size="' + (number > 9 ? 28 : 33) + '" font-weight="700" text-anchor="middle" fill="#fff" font-family="IBM Plex Sans,sans-serif">' + number + '</text></g></g></g>' +
    '<g data-t="head"><path d="M-14,-10C-34,-22 -48,-12 -46,-2C-40,8 -24,8 -12,2Z" fill="' + FACE + '" stroke="' + FACEDARK + '" stroke-width="2.500"/><path d="M-20,-26C-2,-38 32,-32 42,-8C52,14 40,34 18,34C-6,34 -26,16 -26,-4Z" fill="' + FACE + '" stroke="' + FACEDARK + '" stroke-width="2.500"/><ellipse cx="25" cy="18" rx="19" ry="13" fill="' + FACELIT + '"/><path d="M20,11q3,3 5,0M31,11q3,3 5,0" fill="none" stroke="' + FACEDARK + '" stroke-width="2.800" stroke-linecap="round"/>' +
      eye("N", 4) + eye("F", 29) + '<path data-t="mouth" fill="#8c2f45" stroke="' + FACEDARK + '" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>' + puffs(TUFT, 2.5, "#8a80ac") + puffs(TUFT, 0, "#f9f4ea") + '</g></g></g>';
}

/**
 * pose(p): x y dir size step stride; hop, tilt, lean (degrees, the whole animal); eyes 0..1 (.55 looks bored), lookX lookY, brow, smile,
 * mouth [open wide round]; back 1 turns the head round; lie 0..1 lies down; breath.
 */
export function sheepPuppet(svg, name) {
  const root = svg.querySelector('[data-toon="' + name + '"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const st = p.step || 0, ph = p.stride || 0, lie = p.lie || 0, bob = Math.abs(Math.sin(ph)) * 7 * st, up = (p.hop || 0) + bob, air = Math.min(1, (p.hop || 0) / 60), down = lie * 40;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")");
    set("shadow", "transform", "scale(" + f(1 - Math.min(.6, (p.hop || 0) / 260)) + ")");
    set("all", "transform", "translate(0," + f(-up) + ") rotate(" + f(p.lean || 0) + ",0,-70)");
    [["l1", 40, 0], ["l3", 28, Math.PI], ["l2", -22, Math.PI], ["l4", -36, 0]].forEach(([key, hx, o]) => {
      const sw = Math.sin(ph + o) * 22 * st * (1 - air) + (hx > 0 ? 26 : -26) * air, lift = Math.max(0, Math.cos(ph + o)) * 12 * st + 16 * air;
      set(key, "d", "M" + hx + ",-52Q" + f(hx + sw * .2) + ",-28 " + f(hx + sw) + "," + f(-7 - lift + bob * .5)); k[key].style.display = lie > .6 ? "none" : "";
    });
    set("body", "transform", "translate(0," + f(down) + ") scale(1," + f(1 - lie * .08 + Math.sin(p.breath || 0) * .018) + ")"); set("tag", "transform", "scale(" + p.dir + ",1)");
    set("head", "transform", "translate(" + f(60 + lie * 8) + "," + f(-104 + lie * 56) + ") rotate(" + f((p.tilt || 0) + lie * 8) + ") scale(" + (p.back ? -1 : 1) + ",1)");
    ["N", "F"].forEach((s) => {
      const c = -13 + 26 * (1 - Math.max(0, Math.min(1, p.eyes))), x = 11.6 * Math.sqrt(Math.max(0, 1 - (c / 13) ** 2)), low = p.eyes < .12;
      set("pupil" + s, "transform", "translate(" + f((p.lookX || 0) * 4) + "," + f((p.lookY || 0) * 4) + ")");
      set("lid" + s, "d", low ? "M-11.6,0A11.6,13 0 1 1 11.6,0A11.6,13 0 1 1 -11.6,0Z" : "M" + f(-x) + "," + f(c) + "A11.6,13 0 " + (c > 0 ? 1 : 0) + " 1 " + f(x) + "," + f(c) + "Z");
      set("edge" + s, "d", low ? "M-10,3Q0,11 10,3" : "M" + f(-x) + "," + f(c) + "H" + f(x));
      const b = -19 - (p.brow || 0) * 5; set("brow" + s, "d", "M-8," + f(b + 1) + "Q0," + f(b - 3) + " 8," + f(b + 1));
    });
    const [open] = p.mouth || [0], sm = (p.smile || 0) * 4;
    set("mouth", "d", "M15," + f(23 - sm * .3) + "Q25," + f(24 + sm - open * 2) + " 36," + f(22 - sm * .4) + "Q26," + f(24 + sm * 1.1 + open * 17) + " 15," + f(23 - sm * .3) + "Z");
  };
}

/* ---- a dog ---- */

const COATD = "#b9794a", COATDARK = "#6b3f26", COATLIT = "#f4dfc0";

/** Sits on 0,0 and faces right, about 135 tall. */
export function dog() {
  return '<g data-toon="dog"><ellipse data-t="shadow" rx="56" ry="8" fill="#101a3a" opacity=".35"/><g data-t="all"><path data-t="tail" d="M0,0C-22,-4 -40,-18 -44,-40" fill="none" stroke="' + COATD + '" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M4,-88C-20,-76 -48,-44 -46,-14C-44,0 -30,2 -14,2H26C36,-20 42,-56 36,-84Z" fill="' + COATD + '" stroke="' + COATDARK + '" stroke-width="3" stroke-linejoin="round"/><path d="M36,-80C44,-54 36,-24 28,-8C14,-24 10,-58 18,-84Z" fill="' + COATLIT + '"/><path d="M-40,-14C-40,-42 -8,-44 0,-20C2,-10 0,-2 -4,2" fill="none" stroke="' + COATDARK + '" stroke-width="3" stroke-linecap="round"/><path d="M26,-44V-4H38M-22,-1H4" fill="none" stroke="' + COATLIT + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M0,-84Q18,-72 38,-82" fill="none" stroke="#3f8f96" stroke-width="10" stroke-linecap="round"/><circle cx="24" cy="-70" r="6" fill="#f2c02e"/>' +
    '<g data-t="head"><g data-t="jaw"><path d="M6,12C20,14 44,12 56,8C54,24 38,32 22,30C10,28 4,20 6,12Z" fill="' + COATLIT + '" stroke="' + COATDARK + '" stroke-width="2.500"/></g><path data-t="gape" fill="#7a2433"/><path d="M-30,-4C-32,-34 -4,-46 16,-38C28,-32 34,-20 52,-14C64,-10 66,4 56,10C40,18 14,20 -6,18C-22,16 -30,8 -30,-4Z" fill="' + COATD + '" stroke="' + COATDARK + '" stroke-width="3" stroke-linejoin="round"/><path d="M26,-18C40,-14 60,-12 60,0C58,12 30,16 14,14C12,2 14,-10 26,-18Z" fill="' + COATLIT + '"/><ellipse cx="58" cy="-9" rx="8" ry="6.500" fill="#2a1a14"/>' +
      '<g data-t="eye"><circle cx="14" cy="-16" r="6.500" fill="#2a1a14"/><circle cx="16" cy="-18.500" r="2.200" fill="#fff"/></g><path data-t="lid" d="M6,-15Q14,-8 22,-15" fill="none" stroke="#2a1a14" stroke-width="3" stroke-linecap="round"/><path d="M-14,-36C-34,-36 -44,-10 -38,16C-34,28 -18,26 -12,10C-8,-4 -4,-24 -14,-36Z" fill="' + COATDARK + '"/></g></g></g>';
}

/** pose(p): x y dir size; tilt (minus is up), eyes, open 0..1 its mouth, wag. */
export function dogPuppet(svg) {
  const root = svg.querySelector('[data-toon="dog"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const o = p.open || 0, a = o * 34, r = a * Math.PI / 180;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")");
    set("head", "transform", "translate(18,-104) rotate(" + f(p.tilt || 0) + ")"); set("jaw", "transform", "rotate(" + f(a) + ",4,12)"); set("tail", "transform", "translate(-40,-12) rotate(" + f((p.wag || 0) * 14) + ")");
    set("gape", "d", o < .05 ? "M0,0" : "M8,10L56,8L" + f(4 + 48 * Math.cos(r)) + "," + f(14 + 48 * Math.sin(r)) + "L10,22Z");
    k.eye.style.display = p.eyes > .25 ? "" : "none"; k.lid.style.display = p.eyes > .25 ? "none" : "";
  };
}

/* ---- a snowman ---- */

/** Stands on 0,0, about 385 tall with its hat, faces right. `look`: { hat, hatDark, band, scarf, scarfDark }. */
export function snowman(name, look) {
  const id = "toonSnow" + name.replace(/\W/g, ""), ball = (x, y, r, squash = 1) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * squash + '" fill="url(#' + id + ')" stroke="#a3bcdc" stroke-width="3"/>';
  const twig = (k) => '<g data-t="' + k + '"><path d="M0,0Q38,-7 84,0M60,-3L82,-24M66,-1L88,18" fill="none" stroke="#6b4530" stroke-width="8" stroke-linecap="round"/><path d="M10,-4Q38,-9 66,-5" fill="none" stroke="#a57650" stroke-width="2.500" stroke-linecap="round"/></g>';
  return '<defs><radialGradient id="' + id + '" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef4fc"/><stop offset="1" stop-color="#b9cde8"/></radialGradient></defs><g data-toon="' + name + '"><ellipse data-t="puddle" cy="2" fill="#7fc3e6" stroke="#d6f0fb" stroke-width="3" opacity=".85"/><ellipse data-t="shadow" cy="2" rx="92" ry="12" fill="#4a6590" opacity=".28"/><g data-t="all">' + twig("far") + ball(0, -76, 86, .93) + '<g data-t="upper">' + ball(2, -190, 62) +
    '<g fill="#2c3344"><circle cx="24" cy="-212" r="6.500"/><circle cx="28" cy="-186" r="6.500"/><circle cx="25" cy="-160" r="6.500"/></g>' + twig("near") + '<g data-t="head">' + ball(0, 0, 50) + '<ellipse cx="-14" cy="14" rx="9" ry="6" fill="#f2a0a8" opacity=".5"/><ellipse cx="42" cy="14" rx="6" ry="6" fill="#f2a0a8" opacity=".5"/>' +
      ['N,-2', 'F,30'].map((q) => { const [s, x] = q.split(","); return '<g transform="translate(' + x + ',-10)"><g data-t="eye' + s + '"><circle r="7.500" fill="#1f2434"/><circle data-t="glint' + s + '" cx="2.200" cy="-2.600" r="2.500" fill="#fff"/></g><path data-t="lid' + s + '" d="M-8,0Q0,7 8,0" fill="none" stroke="#1f2434" stroke-width="3.600" stroke-linecap="round"/><path data-t="brow' + s + '" fill="none" stroke="#1f2434" stroke-width="4.500" stroke-linecap="round"/></g>'; }).join("") +
      '<path data-t="mouth" fill="#5a2434" stroke="#1f2434" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><g data-t="nose"><path d="M-4,-8Q26,-8 54,4Q26,12 -4,9Q-9,0 -4,-8Z" fill="#f0862e" stroke="#b5561a" stroke-width="2.500" stroke-linejoin="round"/><path d="M10,-6V0M22,8V2M32,-3V2" stroke="#b5561a" stroke-width="2.500" stroke-linecap="round"/></g>' +
      '<g data-t="scarf"><path d="M-40,28Q0,54 42,28L45,48Q0,76 -44,48Z" fill="' + look.scarf + '"/><path d="M-30,44L-44,108L-18,112L-10,52Z" fill="' + look.scarf + '"/><path d="M-41,94L-15,98M-38,78L-14,82M-26,38L-28,58M0,45V66M26,38L29,58" stroke="' + look.scarfDark + '" stroke-width="5"/></g>' +
      '<g data-t="hat"><path d="M-40,-34C-42,-70 -40,-92 -36,-106Q0,-118 36,-106C40,-92 42,-70 40,-34Z" fill="' + look.hat + '" stroke="' + look.hatDark + '" stroke-width="3"/><path d="M-41,-56Q0,-42 41,-56L40,-34Q0,-22 -40,-34Z" fill="' + look.band + '"/><path d="M-66,-32Q0,-54 66,-32Q58,-16 0,-16T-66,-32Z" fill="' + look.hat + '" stroke="' + look.hatDark + '" stroke-width="3"/><path d="M-26,-100Q-30,-84 -30,-68" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".25"/></g>' +
    '</g></g><g data-t="drops" fill="#8fd0ee" stroke="#4f9ccb" stroke-width="1.500">' + '<path d="M0,-9Q8,2 0,7Q-8,2 0,-9Z"/>'.repeat(5) + '</g></g></g>';
}

/**
 * pose(p): x y dir size; gear: how big hat, scarf and nose are for it (1, more when it has shrunk); hop, lean, tilt; near far:
 * the angle of each arm (0 points ahead, minus is up; far 35 and near 145 hang down); eyes lookX lookY brow worry smile mouth; melt 0..1 with a clock `time`.
 */
export function snowmanPuppet(svg, name) {
  const root = svg.querySelector('[data-toon="' + name + '"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v), drops = [...k.drops.children];
  return function pose(p) {
    const melt = p.melt || 0, g = p.gear || 1, sq = p.squash || 0, shut = p.eyes < .2;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(4) + "," + p.size.toFixed(4) + ")");
    set("puddle", "rx", f(70 + melt * 62)); set("puddle", "ry", f(8 + melt * 9)); k.puddle.style.display = melt > .05 ? "" : "none";
    set("shadow", "transform", "scale(" + f(1 - Math.min(.4, (p.hop || 0) / 200)) + ")");
    set("all", "transform", "translate(0," + f(-(p.hop || 0)) + ") rotate(" + f(p.lean || 0) + ") scale(" + (1 + sq * .5).toFixed(3) + "," + (1 - sq).toFixed(3) + ")"); set("upper", "transform", "rotate(" + f((p.tilt || 0) * .3) + ",0,-140)");
    set("head", "transform", "translate(4,-282) rotate(" + f(p.tilt || 0) + ",0,40)");
    set("near", "transform", "translate(-46,-206) rotate(" + f(p.near == null ? 145 : p.near) + ")"); set("far", "transform", "translate(46,-206) rotate(" + f(p.far == null ? 35 : p.far) + ")");
    set("nose", "transform", "translate(" + f(16 + (p.lookX || 0) * 3) + "," + f(6 + (p.lookY || 0) * 3) + ") scale(" + f(g) + ")"); set("hat", "transform", "translate(0," + f((g - 1) * 20) + ") scale(" + f(g) + ")"); set("scarf", "transform", "translate(0," + f(-(g - 1) * 24) + ") scale(" + f(g) + ")");
    ["N", "F"].forEach((s) => { const side = s === "N" ? -1 : 1, w = (p.worry || 0) * 4, b = -17 - (p.brow || 0) * 4; k["eye" + s].style.display = shut ? "none" : ""; k["lid" + s].style.display = shut ? "" : "none";
      set("eye" + s, "transform", "translate(" + f((p.lookX || 0) * 3) + "," + f((p.lookY || 0) * 4) + ") scale(1," + f(Math.max(.25, p.eyes)) + ")"); set("brow" + s, "d", "M-7," + f(b + 1 - side * w) + "Q0," + f(b - 3) + " 7," + f(b + 1 + side * w)); });
    const [open, wide, round] = p.mouth || [0, 0, 0], sm = (p.smile || 0) * 7, w = 15 + wide * 3 - round * 5;
    set("mouth", "d", "M" + f(12 - w) + "," + f(27 - sm * .5) + "Q12," + f(28 + sm * .8 - open * 3) + " " + f(12 + w) + "," + f(27 - sm * .5) + "Q12," + f(28 + sm + open * 26) + " " + f(12 - w) + "," + f(27 - sm * .5) + "Z");
    k.drops.style.display = melt > .05 ? "" : "none"; drops.forEach((e, i) => { const q = ((p.time || 0) * (.5 + i * .06) + i * .37) % 1, x = [-70, 62, -34, 84, 22][i], y = [-120, -190, -160, -96, -130][i]; e.setAttribute("transform", "translate(" + f(x) + "," + f(y + q * q * -y) + ")"); e.setAttribute("opacity", f(Math.min(1, melt * 1.5) * Math.sin(Math.min(1, q * 1.15) * Math.PI))); });
  };
}

/* ---- a mole ---- */

/** Looks out of its hill at 0,0, faces left when dir is -1; about 130 tall when it is out. */
export function mole() {
  return '<g data-toon="mole"><ellipse rx="86" ry="12" cy="2" fill="#3a2a1c" opacity=".3"/><path d="M-60,-14Q0,-46 60,-14Z" fill="#4a3022"/><clipPath id="toonMole"><rect x="-150" y="-260" width="300" height="240"/></clipPath><g clip-path="url(#toonMole)"><g data-t="all"><path d="M-46,10C-54,-60 -44,-104 -4,-108C40,-108 52,-60 46,10Z" fill="#4c5068" stroke="#2c2f42" stroke-width="3"/><path d="M-24,10C-26,-28 -8,-46 12,-44C32,-40 36,-14 34,10Z" fill="#7b7f9a"/>' +
      '<g data-t="head"><path data-t="gape" fill="#6b2436"/><path d="M-20,-20C-6,-34 28,-30 58,-8C64,-2 60,8 50,8C28,14 -4,14 -18,4C-26,-4 -26,-14 -20,-20Z" fill="#5d6280" stroke="#2c2f42" stroke-width="3"/><ellipse cx="58" cy="-2" rx="11" ry="9" fill="#f29aa6" stroke="#a84f60" stroke-width="2.500"/><g fill="#e6f4fa" stroke="#e0a23c" stroke-width="4"><circle cx="0" cy="-22" r="14"/><circle cx="26" cy="-22" r="12"/></g><g data-t="eye" fill="#1f2434"><circle cx="3" cy="-22" r="4.500"/><circle cx="28" cy="-22" r="4.500"/></g><path data-t="lid" d="M-5,-22Q3,-16 10,-22M21,-22Q28,-16 34,-22" fill="none" stroke="#1f2434" stroke-width="3" stroke-linecap="round"/><path d="M34,10q3,10 8,0M16,-2q0,0 0,0" fill="#fff" stroke="#2c2f42" stroke-width="1.500"/>' +
      '<path d="M-36,-34C-36,-74 30,-80 38,-40Z" fill="#f2b92e" stroke="#a8761a" stroke-width="3"/><path d="M-42,-34Q0,-50 48,-42L46,-33Q0,-40 -40,-26Z" fill="#ffd45e" stroke="#a8761a" stroke-width="2.500"/><circle cx="18" cy="-56" r="10" fill="#fff8d0" stroke="#7d6a4a" stroke-width="3"/></g></g></g>' +
    '<path d="M-92,4C-74,-14 -62,-28 -46,-26C-20,-14 20,-14 46,-26C62,-28 74,-14 92,4Q0,20 -92,4Z" fill="#7a5238"/><path d="M-66,-4l14,-8l14,8l18,-6l18,8l18,-8l16,6l16,-8" fill="none" stroke="#a0704c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<g data-t="paws" fill="#f2a9b2" stroke="#a84f60" stroke-width="2.500" stroke-linejoin="round"><path d="M-60,-22q-8,16 4,18l5,-7l4,9l6,-9l6,7q8,-10 -2,-20Z"/><path d="M36,-22q-8,16 4,18l5,-7l4,9l6,-9l6,7q8,-10 -2,-20Z"/></g><g data-t="arm"><path d="M0,0L52,-14" stroke="#4c5068" stroke-width="19" stroke-linecap="round"/><path d="M50,-24q20,-8 24,2l12,2l-10,7l6,8l-13,-1l-3,9q-16,0 -18,-10Z" fill="#f2a9b2" stroke="#a84f60" stroke-width="2.500" stroke-linejoin="round"/></g></g>';
}

/** pose(p): x y dir size; rise 0..1 how far it is out, tilt, eyes, mouth, arm: null or the angle at which it points ahead (minus is up). */
export function molePuppet(svg) {
  const root = svg.querySelector('[data-toon="mole"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    const down = (1 - p.rise) * 150, open = (p.mouth || [0])[0];
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")");
    set("all", "transform", "translate(0," + f(down) + ")"); set("head", "transform", "translate(4,-84) rotate(" + f(p.tilt || 0) + ")"); set("gape", "d", "M4,4Q26," + f(14 + open * 30) + " 48,6Z");
    k.paws.style.display = p.rise > .6 ? "" : "none"; k.arm.style.display = p.arm != null && p.rise > .9 ? "" : "none"; set("arm", "transform", "translate(34,-52) rotate(" + f(p.arm || 0) + ")");
    k.eye.style.display = p.eyes > .25 ? "" : "none"; k.lid.style.display = p.eyes > .25 ? "none" : "";
  };
}

/* ---- a stork ---- */

/** Stands on 0,0 on long red legs, faces right, about 300 tall. */
export function stork() {
  const leg = (x, a) => '<g data-t="leg' + a + '"><path d="M0,0L4,64L-2,124M-2,124H20M-2,124L-14,128" fill="none" stroke="#d8492f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4" cy="64" r="7" fill="#b5371f"/></g>';
  return '<g data-toon="stork"><ellipse rx="70" ry="9" cy="2" fill="#24482a" opacity=".3"/><g data-t="all">' + leg(0, "1") + leg(0, "2") + '<path d="M-52,-168L-122,-134L-108,-150L-126,-152L-60,-190Z" fill="#23283a"/><path d="M-84,-176C-50,-214 10,-216 44,-188C62,-170 44,-130 6,-124C-34,-120 -74,-140 -84,-176Z" fill="#fff" stroke="#9aa8bd" stroke-width="3"/>' +
    '<g data-t="neck"><path d="M26,-180C54,-196 40,-226 52,-256" fill="none" stroke="#9aa8bd" stroke-width="35" stroke-linecap="round"/><path d="M24,-178C54,-196 40,-226 52,-256" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="M34,-164q8,18 -4,32M46,-172q12,16 4,32" fill="none" stroke="#d3dce8" stroke-width="5" stroke-linecap="round"/><g data-t="head"><path data-t="low" d="M16,6L112,8L20,16Z" fill="#c23c22" stroke="#8f2a16" stroke-width="2" stroke-linejoin="round"/><path d="M14,-10L118,4L18,9Z" fill="#e8593a" stroke="#8f2a16" stroke-width="2" stroke-linejoin="round"/><circle r="25" fill="#fff" stroke="#9aa8bd" stroke-width="3"/><path d="M-22,-14Q-36,-22 -40,-14M-20,-20Q-30,-32 -38,-28" fill="none" stroke="#9aa8bd" stroke-width="4" stroke-linecap="round"/>' +
      '<g data-t="eye"><circle cx="8" cy="-4" r="8" fill="#23283a"/><circle cx="10" cy="-7" r="2.600" fill="#fff"/></g><path data-t="lid" d="M0,-4Q8,3 16,-4" fill="none" stroke="#23283a" stroke-width="3.500" stroke-linecap="round"/><path data-t="brow" d="M0,-18Q8,-23 16,-18" fill="none" stroke="#23283a" stroke-width="4" stroke-linecap="round"/></g></g>' +
    '<g data-t="wing"><path d="M-6,-190C22,-190 30,-168 14,-152C-20,-134 -70,-138 -112,-132C-98,-146 -92,-150 -84,-160C-62,-186 -34,-192 -6,-190Z" fill="#f4f8fd" stroke="#9aa8bd" stroke-width="3"/><path d="M-40,-142C-66,-138 -90,-138 -112,-132C-98,-146 -92,-150 -84,-160C-66,-160 -50,-154 -40,-142Z" fill="#23283a"/><path d="M-50,-172Q-24,-182 0,-176M-40,-158Q-18,-166 4,-162" fill="none" stroke="#c3cfde" stroke-width="4" stroke-linecap="round"/></g></g></g>';
}

/** pose(p): x y dir size; tilt (its head), nod (its neck), eyes, brow, mouth, wing (degrees, plus lifts it), up 0..1 pulls one leg up, hop. */
export function storkPuppet(svg) {
  const root = svg.querySelector('[data-toon="stork"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")"); set("all", "transform", "translate(0," + f(-(p.hop || 0)) + ")");
    set("leg1", "transform", "translate(6,-128)"); set("leg2", "transform", "translate(-16,-128) rotate(" + f((p.up || 0) * -52) + ") scale(1," + f(1 - (p.up || 0) * .35) + ")");
    set("neck", "transform", "rotate(" + f(p.nod || 0) + ",22,-176)"); set("head", "transform", "translate(54,-264) rotate(" + f(p.tilt || 0) + ")"); set("low", "transform", "rotate(" + f((p.mouth || [0])[0] * 20) + ",14,6)");
    set("wing", "transform", "rotate(" + f(p.wing || 0) + ",6,-176)"); set("brow", "transform", "translate(0," + f(-(p.brow || 0) * 3) + ")"); k.eye.style.display = p.eyes > .25 ? "" : "none"; k.lid.style.display = p.eyes > .25 ? "none" : "";
  };
}

/* ---- bread with a face ---- */

const LOAVES = {
  big: { w: 116, h: 150, face: [4, -64, 1.3], body: "M-104,-8C-120,-90 -62,-150 0,-150S120,-90 104,-8Q0,12 -104,-8Z", tone: ["#e0a25a", "#b46a30", "#7d431c"], cuts: "M-62,-126Q-20,-104 6,-146Q-6,-104 -62,-126ZM18,-146Q34,-108 74,-116Q26,-98 18,-146Z", shine: "M-84,-58C-80,-94 -62,-118 -40,-130", flour: [[-70, -94], [-50, -108], [60, -96], [80, -72], [-86, -40], [88, -40], [34, -120], [-20, -122]] },
  roll: { w: 52, h: 66, face: [2, -27, .72], body: "M-46,-4C-58,-40 -34,-66 0,-66S58,-40 46,-4Q0,7 -46,-4Z", tone: ["#ffd488", "#e39a42", "#ad6521"], cuts: "M-30,-56Q0,-40 30,-57Q2,-50 -30,-56Z", shine: "M-38,-26C-38,-40 -32,-50 -24,-55", flour: [] },
  small: { w: 72, h: 100, face: [3, -42, 1.02], body: "M-64,-6C-80,-58 -46,-100 0,-100S80,-58 64,-6Q0,9 -64,-6Z", tone: ["#f7c67c", "#cf8640", "#955322"], cuts: "M-40,-82Q-26,-76 -20,-94Q-24,-72 -40,-82ZM-8,-84Q8,-78 14,-98Q12,-74 -8,-84ZM26,-80Q42,-74 46,-84Q42,-68 26,-80Z", shine: "M-54,-36C-54,-60 -44,-76 -32,-84", flour: [[-50, -58], [52, -58], [58, -36], [-58, -28]] }
};
/** A loaf, standing on 0,0. `kind`: big (232 wide), roll (104) or small (144). It looks at us, a little to the right. */
export function loaf(name, kind) {
  const l = LOAVES[kind], id = "toonLoaf" + name.replace(/\W/g, ""), [fx, fy, fs] = l.face;
  const eye = (s, x) => '<g transform="translate(' + x + ',0)"><g data-t="eye' + s + '"><ellipse rx="7.500" ry="9" fill="#2f1a10"/><g data-t="glint' + s + '"><circle cx="2.400" cy="-3" r="2.700" fill="#fff"/><circle cx="-2.200" cy="3.400" r="1.300" fill="#fff" opacity=".8"/></g></g><path data-t="lid' + s + '" d="M-9,-1Q0,8 9,-1" fill="none" stroke="#2f1a10" stroke-width="3.600" stroke-linecap="round"/><path data-t="brow' + s + '" fill="none" stroke="#5a2f14" stroke-width="4" stroke-linecap="round"/></g>';
  return '<defs><radialGradient id="' + id + '" cx=".6" cy=".28" r=".85">' + l.tone.map((c, i) => '<stop offset="' + [0, .55, 1][i] + '" stop-color="' + c + '"/>').join("") + '</radialGradient></defs><g data-toon="' + name + '"><ellipse data-t="shadow" cy="2" rx="' + l.w * .95 + '" ry="' + l.w * .1 + '" fill="#2a150a" opacity=".3"/><g data-t="all">' +
    '<g data-t="steam" fill="none" stroke="#fff" stroke-width="' + (l.w > 60 ? 6 : 4) + '" stroke-linecap="round">' + [-.4, 0, .4].map((x) => '<path d="M' + f(l.w * x) + "," + (-l.h - 12) + "q" + (-l.w * .12).toFixed(1) + "," + (-l.h * .1).toFixed(1) + " 0," + (-l.h * .2).toFixed(1) + "t0," + (-l.h * .2).toFixed(1) + '"/>').join("") + '</g>' +
    '<path d="' + l.body + '" fill="url(#' + id + ')" stroke="#5e3214" stroke-width="3.500" stroke-linejoin="round"/><path d="' + l.cuts + '" fill="#fbe6b8" stroke="#a86a30" stroke-width="1.600" stroke-linejoin="round"/><path d="' + l.shine + '" fill="none" stroke="#fff3cf" stroke-width="' + (l.w > 60 ? 7 : 4) + '" stroke-linecap="round" opacity=".55"/><g fill="#fff6e0" opacity=".7">' + l.flour.map(([x, y], i) => '<circle cx="' + x + '" cy="' + y + '" r="' + (2 + i % 3) + '"/>').join("") + '</g>' +
    '<g transform="translate(' + fx + "," + fy + ") scale(" + fs + ')"><g data-t="face"><ellipse cx="-34" cy="15" rx="10" ry="6.500" fill="#e2573c" opacity=".38"/><ellipse cx="34" cy="15" rx="10" ry="6.500" fill="#e2573c" opacity=".38"/>' + eye("N", -19) + eye("F", 19) + '<path data-t="mouth" fill="#6b1f22" stroke="#4a2110" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g></g></g></g>';
}

/** pose(p): x y size; tilt (it rocks on its base), squash, hop, nod (its face goes down); eyes, lookX, lookY, brow, worry, smile, mouth [open wide round], steam 0..1, time. */
export function loafPuppet(svg, name) {
  const root = svg.querySelector('[data-toon="' + name + '"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + p.size.toFixed(3) + ")");
    set("shadow", "transform", "scale(" + f(1 - Math.min(.5, (p.hop || 0) / 160)) + ")"); k.shadow.style.display = p.shadow === 0 ? "none" : "";
    const q = p.squash || 0; set("all", "transform", "translate(0," + f(-(p.hop || 0)) + ") rotate(" + f(p.tilt || 0) + ") scale(" + (1 + q * .6).toFixed(3) + "," + (1 - q).toFixed(3) + ")");
    set("face", "transform", "translate(" + f((p.lookX || 0) * 7) + "," + f((p.lookY || 0) * 5 + (p.nod || 0)) + ")");
    const open = p.eyes > .25, w = p.worry || 0;
    [["N", -1], ["F", 1]].forEach(([s, side]) => {
      k["eye" + s].style.display = open ? "" : "none"; k["lid" + s].style.display = open ? "none" : ""; set("eye" + s, "transform", "scale(" + f(Math.min(1.15, .85 + p.eyes * .15)) + "," + f(Math.max(.3, p.eyes)) + ")"); set("glint" + s, "transform", "translate(" + f((p.lookX || 0) * 1.6) + "," + f((p.lookY || 0) * 1.6) + ")");
      const y = -17 - (p.brow || 0) * 5; set("brow" + s, "d", "M-8," + f(y + (side < 0 ? w * 4 : -w * 4)) + "Q0," + f(y - 4) + " 8," + f(y + (side < 0 ? -w * 4 : w * 4)));
    });
    const [o, wide, rnd] = p.mouth || [0, 0, 0], mw = 11 + (wide || 0) * 3 - (rnd || 0) * 4, sm = (p.smile || 0) * 6, h = o * 17;
    set("mouth", "d", "M" + f(-mw) + "," + f(16 - sm * .4) + "Q0," + f(16 + sm * .7 - h * .35) + " " + f(mw) + "," + f(16 - sm * .4) + "Q0," + f(16 + sm * .9 + h * 1.8) + " " + f(-mw) + "," + f(16 - sm * .4) + "Z");
    const st = p.steam || 0; k.steam.style.display = st > .02 ? "" : "none"; const c = ((p.time || 0) * .45 + p.x * .01) % 1; set("steam", "opacity", f(st * .75 * Math.sin(c * Math.PI))); set("steam", "transform", "translate(0," + f(-c * 16) + ")");
  };
}

/* ---- a cow ---- */

const HIDEC = "#fffaf0", LINEC = "#4a3226", SPOT = "#8a5a3c", MUZZLE = "#f2b0a4", HOOF = "#4f3a30";
export const CROWN = '<path d="M-42,0L-50,-50L-24,-28L0,-62L24,-28L50,-50L42,0Q0,12 -42,0Z" fill="#ffd45e" stroke="#94641c" stroke-width="3" stroke-linejoin="round"/><path d="M-41,-8Q0,4 41,-8" fill="none" stroke="#b9821f" stroke-width="5"/><circle cx="-50" cy="-52" r="6" fill="#d9485a" stroke="#94641c" stroke-width="2"/><circle cy="-64" r="7" fill="#5fc0d9" stroke="#94641c" stroke-width="2"/><circle cx="50" cy="-52" r="6" fill="#d9485a" stroke="#94641c" stroke-width="2"/><path d="M-34,-12L-38,-32" stroke="#fff6cf" stroke-width="4" stroke-linecap="round"/>';
/** Stands with its hooves on 0,0 and faces right, about 200 tall and 250 long; `sit: 1` sits up like a person. */
export function cow() {
  const limb = (k, back) => '<g data-t="' + k + '"><path data-t="' + k + 'l" fill="none" stroke="' + LINEC + '" stroke-width="27" stroke-linecap="round"/><path data-t="' + k + 'm" fill="none" stroke="' + (back ? "#e0d3c0" : HIDEC) + '" stroke-width="21" stroke-linecap="round"/><path data-t="' + k + 'h" d="M-13,-15H13L16,1H-16Z" fill="' + HOOF + '" stroke="' + LINEC + '" stroke-width="2"/></g>';
  const eye = (k, x) => '<g transform="translate(' + x + ',-14)"><g data-t="eye' + k + '"><ellipse rx="11" ry="13" fill="#fff" stroke="#0002" stroke-width="1.500"/><g data-t="pupil' + k + '"><circle r="6.500" fill="#2c1b14"/><circle cx="2" cy="-2.600" r="2.200" fill="#fff"/></g></g><path data-t="lid' + k + '" d="M-11,0Q0,10 11,0" fill="none" stroke="#2c1b14" stroke-width="3.600" stroke-linecap="round"/><path d="M-9,-13L-14,-19M0,-15V-22M9,-13L14,-19" stroke="#2c1b14" stroke-width="2.600" stroke-linecap="round"/><path data-t="brow' + k + '" d="M-9,-27Q0,-33 9,-27" fill="none" stroke="' + SPOT + '" stroke-width="5" stroke-linecap="round"/></g>';
  return '<g data-toon="cow"><ellipse data-t="shadow" rx="104" ry="12" fill="#3a2412" opacity=".3"/><g data-t="all"><g data-t="walking"><path data-t="tail" d="M0,0C-26,8 -34,40 -26,74" fill="none" stroke="' + LINEC + '" stroke-width="8" stroke-linecap="round"/><path data-t="tuft" d="M0,0q-15,16 -3,32q17,-8 3,-32Z" fill="' + SPOT + '" stroke="' + LINEC + '" stroke-width="2"/>' + limb("l1", true) + limb("l2", true) +
      '<path d="M-48,-66Q-36,-38 -14,-44Q-4,-56 -4,-70Z" fill="' + MUZZLE + '" stroke="' + LINEC + '" stroke-width="3"/><path d="M-92,-120C-90,-158 -50,-160 -10,-154C30,-160 74,-162 84,-126C92,-90 70,-62 30,-60C-10,-54 -50,-54 -76,-66C-94,-78 -96,-98 -92,-120Z" fill="' + HIDEC + '" stroke="' + LINEC + '" stroke-width="4" stroke-linejoin="round"/><path d="M-62,-152C-76,-130 -58,-106 -34,-112C-8,-112 -6,-140 -22,-153ZM30,-157C18,-140 30,-124 48,-128C64,-130 72,-142 66,-150ZM-4,-62C-8,-84 20,-92 34,-78C42,-70 38,-62 30,-60Z" fill="' + SPOT + '"/>' + limb("l3") + limb("l4") + '</g>' +
    '<g data-t="sitting"><path d="M-54,0C-70,-60 -58,-150 -12,-172C34,-176 62,-130 62,-70C64,-34 58,-10 48,0Z" fill="' + HIDEC + '" stroke="' + LINEC + '" stroke-width="4"/><path d="M-50,-40C-30,-50 -22,-84 -44,-104C-56,-84 -58,-60 -50,-40ZM30,-150C14,-138 24,-112 48,-116C46,-134 40,-144 30,-150ZM10,-20C0,-40 20,-58 40,-46C50,-34 40,-14 26,-12Z" fill="' + SPOT + '"/>' + limb("s1") + limb("s2") + limb("s3") + limb("s4") + '</g>' +
    '<g data-t="head"><path d="M-34,-44C-52,-54 -56,-78 -42,-88C-44,-70 -34,-62 -18,-58ZM34,-44C52,-54 56,-78 42,-88C44,-70 34,-62 18,-58Z" fill="#f4e2b8" stroke="' + LINEC + '" stroke-width="3" stroke-linejoin="round"/><path d="M-34,-32C-62,-50 -78,-38 -76,-26C-66,-14 -46,-14 -32,-20ZM44,-34C66,-48 80,-38 78,-26C70,-16 54,-16 42,-22Z" fill="' + SPOT + '" stroke="' + LINEC + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-38,-34C-34,-62 38,-62 44,-34C50,-4 48,20 40,34H-26C-38,18 -42,-8 -38,-34Z" fill="' + HIDEC + '" stroke="' + LINEC + '" stroke-width="4"/><path d="M-37,-36C-32,-60 -6,-60 2,-54C10,-30 -2,2 -18,4C-36,0 -42,-20 -37,-36Z" fill="' + SPOT + '"/><path data-t="jaw" fill="#8c2f45" stroke="' + LINEC + '" stroke-width="3"/><path d="M-32,22C-34,4 -8,0 10,0S54,4 52,22C50,42 30,44 10,44S-30,42 -32,22Z" fill="' + MUZZLE + '" stroke="' + LINEC + '" stroke-width="4"/><ellipse cx="-6" cy="16" rx="5" ry="7" fill="#9c4f4a"/><ellipse cx="28" cy="16" rx="5" ry="7" fill="#9c4f4a"/><path data-t="lip" fill="none" stroke="' + LINEC + '" stroke-width="3.500" stroke-linecap="round"/>' +
      eye("N", -10) + eye("F", 24) + '<path d="M-12,-56Q-2,-44 2,-58Q8,-44 16,-58Q12,-72 0,-70Q-12,-70 -12,-56Z" fill="' + SPOT + '" stroke="' + LINEC + '" stroke-width="2"/><g data-t="crown" transform="translate(4,-60) rotate(7) scale(.86)">' + CROWN + '</g></g>' +
    '<g data-t="bell"><path d="M-22,-3Q0,10 24,-3" fill="none" stroke="#b5392f" stroke-width="9" stroke-linecap="round"/><path d="M-11,6H13L18,28H-16Z" fill="#ffd45e" stroke="#94641c" stroke-width="2.500" stroke-linejoin="round"/><circle cx="1" cy="31" r="5" fill="#94641c"/></g></g></g>';
}

/**
 * pose(p): x y dir size step stride; hop, lean (the whole animal, degrees), tilt (its head), sit 0 or 1, crown 0 or 1; eyes lookX lookY brow smile,
 * open 0..1 its mouth, up 0..1 dances on its hind legs, swing -1..1 what the front legs do then, wag.
 */
export function cowPuppet(svg) {
  const root = svg.querySelector('[data-toon="cow"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  const limb = (key, x0, y0, mx, my, x, y, r) => { const d = "M" + f(x0) + "," + f(y0) + "Q" + f(mx) + "," + f(my) + " " + f(x) + "," + f(y); set(key + "l", "d", d); set(key + "m", "d", d); set(key + "h", "transform", "translate(" + f(x) + "," + f(y + 7) + ") rotate(" + f(r || 0) + ",0,-8)"); };
  return function pose(p) {
    const st = p.step || 0, ph = p.stride || 0, sit = p.sit > .5, upr = p.up || 0, sw = p.swing || 0, bob = Math.abs(Math.sin(ph)) * 7 * st;
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")");
    k.walking.style.display = sit ? "none" : ""; k.sitting.style.display = sit ? "" : "none"; k.crown.style.display = p.crown ? "" : "none"; k.shadow.style.display = sit ? "none" : "";
    set("shadow", "transform", "scale(" + f(1 - Math.min(.5, (p.hop || 0) / 160)) + ")"); set("all", "transform", "translate(0," + f(-(p.hop || 0) - bob) + ") rotate(" + f((p.lean || 0) - upr * 58) + ",-50,-16)");
    let hx = 82, hy = -158;
    if (sit) {
      hx = 6; hy = -212; limb("s1", -36, -130, -70, -96, -48, -68, 20); limb("s2", 40, -130, 82, -100, 62, -68, -20); limb("s3", -26, -18, -40, 4, -34, 14); limb("s4", 30, -18, 44, 4, 38, 14);
    } else {
      [["l1", 58, 0], ["l3", 40, Math.PI], ["l2", -52, Math.PI], ["l4", -70, 0]].forEach(([key, x0, o]) => {
        const s = Math.sin(ph + o) * 26 * st, l = Math.max(0, Math.cos(ph + o)) * 16 * st, front = x0 > 0;
        if (front && upr > .02) limb(key, x0, -84, x0 + 30, -62 + sw * (o ? 16 : -16), x0 + 8 + 30 * upr, -40 + sw * (o ? 26 : -26), -40 * upr);
        else if (upr > .02) { const a = upr * 58 * Math.PI / 180, dx = x0 + 50 + s * .6, dy = 56 - 8; limb(key, x0, -84, x0 - 14 * upr, -46, -50 + (x0 + 50) * .7 + Math.cos(a) * s * .5 - Math.sin(a) * 30 - 0 * dx, -12 + Math.sin(a) * 6 - l - 0 * dy, upr * 58); }
        else limb(key, x0, -84, x0 + s * .3 + (front ? 2 : -8), -44, x0 + s, -14 - l + bob);
      });
      set("tail", "transform", "translate(-88,-134) rotate(" + f((p.wag || 0) * 16) + ")"); const w = (p.wag || 0) * 16 * Math.PI / 180; set("tuft", "transform", "translate(" + f(-88 - 26 * Math.cos(w) - 74 * Math.sin(w)) + "," + f(-134 + 74 * Math.cos(w) - 26 * Math.sin(w)) + ")");
    }
    set("head", "transform", "translate(" + hx + "," + hy + ") rotate(" + f((p.tilt || 0) + upr * 50) + ",0,20)"); set("bell", "transform", sit ? "translate(4,-160)" : "translate(66,-112) rotate(" + f(-14 + sw * 8) + ")");
    const shut = p.eyes < .25, o = p.open || 0, sm = (p.smile == null ? .5 : p.smile) * 7;
    ["N", "F"].forEach((s) => { k["eye" + s].style.display = shut ? "none" : ""; k["lid" + s].style.display = shut ? "" : "none"; set("eye" + s, "transform", "scale(1," + f(Math.max(.3, p.eyes)) + ")"); set("pupil" + s, "transform", "translate(" + f((p.lookX || 0) * 4) + "," + f((p.lookY || 0) * 5) + ")"); set("brow" + s, "transform", "translate(0," + f(-(p.brow || 0) * 4) + ")"); });
    k.jaw.style.display = o > .05 ? "" : "none"; set("jaw", "d", "M-18,36Q10," + f(40 + o * 52) + " 38,36Z"); set("lip", "d", "M-12," + f(31 - sm * .4) + "Q10," + f(32 + sm) + " 34," + f(31 - sm * .4));
  };
}

/* ---- a boat with a face ---- */

const BALLOONS = ["#e0533f", "#f2b632", "#4f9fc4", "#e77fa6", "#6fb262", "#9a74c9"];
/** Balloons on strings that end in 0,0. Each is a child, so that they can go off one after the other. */
export function balloons(count, seed = 1, string = 150) {
  let out = "", s = seed * 7919; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / 4), x = ((i % 4) - 1.5) * 42 + (row % 2 ? 20 : -4) + r() * 10, y = -string - row * 46 - r() * 14, c = BALLOONS[Math.floor(r() * 6 + i) % 6];
    out += '<g><path d="M' + f(x) + "," + f(y + 36) + "Q" + f(x * .3) + "," + f(y * .5) + ' 0,0" fill="none" stroke="#5b5348" stroke-width="1.600"/><ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="27" ry="33" fill="' + c + '" stroke="#0003" stroke-width="2"/><path d="M' + f(x - 5) + "," + f(y + 40) + "L" + f(x) + "," + f(y + 32) + "L" + f(x + 5) + "," + f(y + 40) + 'Z" fill="' + c + '"/><path d="M' + f(x - 14) + "," + f(y - 8) + "q2,-12 11,-15" + '" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>';
  }
  return out;
}

/** An old rowing boat, its water line at 0,0, about 340 long; faces right and is never mirrored. Passengers go into its [data-t="seat"]. */
export function boat(name = "BERTA") {
  const wing = (k, far) => '<g data-t="' + k + '"><path d="M0,0C-30,-60 -86,-118 -190,-148C-176,-122 -184,-106 -196,-92C-172,-88 -168,-70 -176,-54C-150,-56 -140,-40 -142,-26C-116,-32 -100,-18 -98,-4C-70,-14 -40,-6 0,0Z" fill="' + (far ? "#d8d3c2" : "#fffaf0") + '" stroke="#8d8570" stroke-width="3" stroke-linejoin="round"/><path d="M0,0C-40,-64 -96,-116 -190,-148M-20,-24L-176,-54M-10,-10L-98,-4M-40,-50L-196,-92" fill="none" stroke="#a9713f" stroke-width="6" stroke-linecap="round"/><rect x="-128" y="-92" width="24" height="24" fill="#e77f6c" opacity=".8" transform="rotate(20 -116 -80)"/><path d="M-76,-44h22v20h-22z" fill="#7fb0c9" opacity=".8"/></g>';
  const eye = (k, x) => '<g transform="translate(' + x + ',-30)"><g data-t="eye' + k + '"><ellipse rx="14" ry="16" fill="#fff" stroke="#24505c" stroke-width="2.500"/><g data-t="pupil' + k + '"><circle r="7.500" fill="#2c1b14"/><circle cx="2.400" cy="-3" r="2.700" fill="#fff"/></g></g><path data-t="lid' + k + '" d="M-13,0Q0,11 13,0" fill="none" stroke="#173a44" stroke-width="4.500" stroke-linecap="round"/><path data-t="brow' + k + '" fill="none" stroke="#173a44" stroke-width="5" stroke-linecap="round"/></g>';
  const wheel = (x) => '<g transform="translate(' + x + ',52)"><g data-w="1"><circle r="19" fill="#8a5f3a" stroke="#4a2f1a" stroke-width="4"/><path d="M-15,0H15M0,-15V15" stroke="#4a2f1a" stroke-width="4"/></g><circle r="4" fill="#4a2f1a"/></g>';
  return '<g data-toon="boat"><g data-t="tied"></g>' + wing("wingF", true) + '<path d="M-162,-66Q10,-62 184,-92Q20,-20 -158,-50Z" fill="#6b4526" stroke="#3f2614" stroke-width="3"/><g data-t="pole"><path d="M-140,-54V-176" stroke="#5f3f26" stroke-width="8" stroke-linecap="round"/><path d="M-140,-172H-112" stroke="#5f3f26" stroke-width="6" stroke-linecap="round"/><g transform="translate(-112,-168)"><g data-t="shine"><circle cy="26" r="120" fill="url(#toonBoatGlow)"/></g><path d="M-11,8Q0,-10 11,8" fill="none" stroke="#2c3040" stroke-width="4"/><path data-t="pane" d="M-14,9H14L17,42H-17Z" stroke="#2c3040" stroke-width="4" stroke-linejoin="round"/><path d="M-19,40H19V48H-19Z" fill="#2c3040"/></g></g><defs><radialGradient id="toonBoatGlow"><stop offset="0" stop-color="#fff0b8" stop-opacity=".9"/><stop offset=".35" stop-color="#ffd67a" stop-opacity=".4"/><stop offset="1" stop-color="#ffc65a" stop-opacity="0"/></radialGradient></defs>' +
    '<g data-t="seat"></g><g data-t="wheels"><path d="M-112,40H92V50H-112Z" fill="#a9713f" stroke="#4a2f1a" stroke-width="3"/>' + wheel(-88) + wheel(-10) + wheel(68) + '</g>' +
    '<path d="M-162,-62Q10,-24 186,-94C184,-28 128,32 76,38H-102C-144,32 -160,-16 -162,-62Z" fill="#3f93a3" stroke="#1f4f5b" stroke-width="4" stroke-linejoin="round"/><path d="M-154,-22Q-6,12 166,-34C150,4 112,34 76,38H-102C-132,34 -148,8 -154,-22Z" fill="#2f7685"/><path d="M-161,-44Q4,-6 182,-64L178,-50Q4,8 -158,-30Z" fill="#fff3d8"/><path d="M-140,14Q-20,32 122,10M-120,30Q-20,38 92,28" fill="none" stroke="#1f4f5b" stroke-width="3" opacity=".45"/>' +
    '<path d="M-166,-64Q10,-24 190,-96" fill="none" stroke="#5f3a1c" stroke-width="13" stroke-linecap="round"/><path d="M-162,-66Q10,-28 186,-97" fill="none" stroke="#c98d52" stroke-width="6" stroke-linecap="round"/><text x="-108" y="6" font-size="25" font-weight="700" fill="#fff3d8" font-family="IBM Plex Sans,sans-serif" transform="rotate(6 -108 6)">' + name + '</text>' +
    '<g data-t="hole"><path d="M-46,10L-34,-6L-18,-2L-4,-12L10,0L24,-2L22,14L32,24L12,28L0,36L-16,28L-34,30L-36,18Z" fill="#1d1410" stroke="#123842" stroke-width="3" stroke-linejoin="round"/><path d="M-46,10L-58,4M24,-2L36,-12M-34,30L-44,34" stroke="#123842" stroke-width="3" stroke-linecap="round"/></g><g data-t="patch" transform="rotate(-5)"><rect x="-58" y="-8" width="96" height="36" rx="3" fill="#d9a264" stroke="#6b4526" stroke-width="3"/><path d="M-50,4H28M-46,16H20" stroke="#a9713f" stroke-width="2.500"/><g fill="#4b4a50"><circle cx="-49" cy="0" r="3.500"/><circle cx="29" cy="0" r="3.500"/><circle cx="-49" cy="20" r="3.500"/><circle cx="29" cy="20" r="3.500"/></g></g>' +
    '<g data-t="face"><ellipse cx="76" cy="0" rx="13" ry="8" fill="#ef8f7c" opacity=".6"/><ellipse cx="146" cy="-14" rx="9" ry="8" fill="#ef8f7c" opacity=".6"/>' + eye("N", 92) + eye("F", 130) + '<path data-t="mouth" fill="#6b1f22" stroke="#173a44" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g>' + wing("wingN", false) + '</g>';
}

/**
 * pose(p): x y size rot (degrees); eyes lookX lookY brow worry smile mouth [open wide round]; wings 0 or 1 and flap (degrees, plus is up),
 * wheels 0 or 1 and roll (degrees), hole, patch, pole 0 or 1, light 0..1.
 */
export function boatPuppet(svg) {
  const root = svg.querySelector('[data-toon="boat"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v), show = (key, on) => { k[key].style.display = on ? "" : "none"; }, wheels = [...root.querySelectorAll("[data-w]")];
  return function pose(p) {
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") rotate(" + f(p.rot || 0) + ") scale(" + p.size.toFixed(3) + ")"); set("seat", "transform", "scale(" + (1 / p.size).toFixed(3) + ")");
    show("wingN", p.wings); show("wingF", p.wings); set("wingN", "transform", "translate(20,-40) rotate(" + f(24 - (p.flap || 0)) + ")"); set("wingF", "transform", "translate(50,-62) rotate(" + f(44 - (p.flap || 0) * .8) + ") scale(.9)");
    show("wheels", p.wheels); wheels.forEach((w) => w.setAttribute("transform", "rotate(" + f(p.roll || 0) + ")")); show("hole", p.hole); show("patch", p.patch); show("pole", p.pole); show("shine", p.light > .02); set("shine", "opacity", f(p.light || 0)); set("pane", "fill", p.light > .3 ? "#fff0b8" : "#55627a");
    const shut = p.eyes < .22, w = p.worry || 0; set("face", "transform", "translate(" + f((p.lookX || 0) * 2) + "," + f((p.lookY || 0) * 2) + ")");
    [["N", -1], ["F", 1]].forEach(([s, side]) => { show("eye" + s, !shut); show("lid" + s, shut); set("eye" + s, "transform", "scale(1," + f(Math.max(.25, p.eyes)) + ")"); set("pupil" + s, "transform", "translate(" + f((p.lookX || 0) * 5) + "," + f((p.lookY || 0) * 6.500) + ")"); const y = -23 - (p.brow || 0) * 5; set("brow" + s, "d", "M-11," + f(y + 2 - side * w * 6) + "Q0," + f(y - 4) + " 11," + f(y + 2 + side * w * 6)); });
    const [o, wide, rnd] = p.mouth || [0, 0, 0], sm = (p.smile || 0) * 9, mw = 19 + (wide || 0) * 4 - (rnd || 0) * 7, h = o * 22;
    set("mouth", "d", "M" + f(114 - mw) + "," + f(6 - sm * .5) + "Q114," + f(5 + sm * .8 - h * .2) + " " + f(114 + mw) + "," + f(2 - sm * .5) + "Q114," + f(6 + sm + h * 1.7) + " " + f(114 - mw) + "," + f(6 - sm * .5) + "Z");
  };
}

/* ---- a duck ---- */

/** White, about 130 tall, with a stopwatch round its neck; stands or swims on 0,0 and faces right. */
export function duck() {
  return '<g data-toon="duck"><g data-t="all"><g data-t="feet"><path d="M-6,-12V-2M16,-12V-2" stroke="#e8862c" stroke-width="7"/><path d="M-10,0L14,0L2,-9ZM12,0L36,0L24,-9Z" fill="#f09a3a" stroke="#a85a14" stroke-width="2" stroke-linejoin="round"/></g>' +
    '<path d="M-60,-36C-76,-50 -92,-58 -84,-72C-64,-68 -40,-58 -14,-70C2,-76 6,-90 12,-112H50C52,-88 62,-62 56,-36C50,-10 20,-6 -10,-7C-40,-8 -56,-18 -60,-36Z" fill="#fff" stroke="#7d8a9c" stroke-width="3" stroke-linejoin="round"/><path d="M-50,-26C-30,-6 30,-6 52,-32" fill="none" stroke="#c9d3de" stroke-width="7" stroke-linecap="round" opacity=".8"/>' +
    '<g data-t="wing"><path d="M14,-54C-6,-66 -40,-60 -68,-46C-58,-42 -58,-36 -62,-32C-50,-32 -46,-26 -48,-20C-20,-16 12,-24 14,-54Z" fill="#f1f5f9" stroke="#7d8a9c" stroke-width="3" stroke-linejoin="round"/><path d="M-44,-44Q-22,-50 -4,-46M-40,-32Q-20,-36 -2,-34" fill="none" stroke="#b7c3d1" stroke-width="3" stroke-linecap="round"/></g>' +
    '<path d="M14,-82Q32,-66 54,-80" fill="none" stroke="#d9485a" stroke-width="6" stroke-linecap="round"/><g data-t="watch" transform="translate(38,-50)"><path d="M-3,-22H3V-16H-3Z" fill="#94641c"/><circle r="18" fill="#ffd45e" stroke="#94641c" stroke-width="3"/><circle r="13.500" fill="#fff"/><text data-t="count" y="6" font-size="17" font-weight="700" text-anchor="middle" fill="#1f2a3c" font-family="IBM Plex Sans,sans-serif"></text></g>' +
    '<g data-t="head"><path d="M-14,-24q-16,-10 -12,-22q8,2 12,10q0,-12 8,-16q6,8 2,20" fill="#fff" stroke="#7d8a9c" stroke-width="3" stroke-linejoin="round"/><path data-t="jaw" fill="#c9661a" stroke="#a85a14" stroke-width="2"/><circle r="27" fill="#fff" stroke="#7d8a9c" stroke-width="3"/><path d="M-18,16Q0,28 20,14V24H-18Z" fill="#fff"/><path d="M20,-6C34,-10 54,-4 60,4C52,10 34,10 20,10Q16,2 20,-6Z" fill="#f5a23c" stroke="#a85a14" stroke-width="2.500" stroke-linejoin="round"/><path d="M44,0l6,1" stroke="#a85a14" stroke-width="2.500" stroke-linecap="round"/><ellipse cx="2" cy="10" rx="7" ry="5" fill="#f2a0a8" opacity=".55"/>' +
      '<g data-t="eye"><circle cx="9" cy="-6" r="8.500" fill="#fff" stroke="#7d8a9c" stroke-width="2"/><circle data-t="pupil" cx="11" cy="-5" r="4.500" fill="#1f2434"/></g><path data-t="lid" fill="#e4eaf1" stroke="#1f2434" stroke-width="2.600" stroke-linejoin="round"/><path data-t="brow" d="M0,-20Q9,-25 17,-20" fill="none" stroke="#7d8a9c" stroke-width="4" stroke-linecap="round"/></g></g></g>';
}

/** pose(p): x y dir size; hop, rot; tilt, eyes 0..1 (.5 is not impressed), lookX lookY, brow, mouth, wing (degrees, plus is up), feet 0 or 1, count: what the watch shows. */
export function duckPuppet(svg) {
  const root = svg.querySelector('[data-toon="duck"]'), k = parts(root), set = (key, a, v) => k[key].setAttribute(a, v);
  return function pose(p) {
    root.setAttribute("transform", "translate(" + f(p.x) + "," + f(p.y) + ") scale(" + (p.size * p.dir).toFixed(3) + "," + p.size.toFixed(3) + ")"); set("all", "transform", "translate(0," + f(-(p.hop || 0)) + ") rotate(" + f(p.rot || 0) + ",0,-40)");
    k.feet.style.display = p.feet ? "" : "none"; set("wing", "transform", "rotate(" + f(p.wing || 0) + ",12,-50)"); set("head", "transform", "translate(31,-116) rotate(" + f(p.tilt || 0) + ",0,16)");
    k.count.textContent = p.count == null ? "" : p.count; set("count", "transform", "scale(" + p.dir + ",1)");
    const o = (p.mouth || [0])[0]; set("jaw", "d", "M18,6L" + f(52 - o * 8) + "," + f(8 + o * 24) + "L20," + f(14 + o * 8) + "Z");
    const c = -14.500 + 17 * (1 - Math.min(1, p.eyes)); set("lid", "d", p.eyes < .15 ? "M0,-6A9,9 0 1 1 18,-6A9,9 0 1 1 0,-6ZM1,-4Q9,3 17,-4" : p.eyes > .97 ? "M0,-9Q9,-18 18,-9" : "M0," + f(c + 2) + "Q-1,-15 9,-15Q19,-15 18," + f(c + 2) + "Z");
    set("pupil", "transform", "translate(" + f((p.lookX || 0) * 2.500) + "," + f((p.lookY || 0) * 3) + ")"); set("brow", "transform", "translate(0," + f(-(p.brow || 0) * 4) + ")");
  };
}
