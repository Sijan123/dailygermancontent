/*
 * Sound effects, worked out sample by sample, so there are no files and no
 * licences. Every maker returns a Float32Array for a sample rate.
 *
 * A scene names what it wants, in times of its own:
 *   export const sounds = (T) => ({
 *     beds: [["wind", from, to, volume], ...],      // runs underneath, fades in and out
 *     cues: [["door", time, volume], ...] });       // happens once
 * Keep beds near .1 to .4 and cues near .3 to .8: the voice must stay in front.
 */

const TAU = Math.PI * 2;
const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/** Noise through a resonant filter whose middle and width may change over time. */
function hiss(sr, seconds, seed, freq, q, level) {
  const n = Math.floor(sr * seconds), out = new Float32Array(n), r = random(seed);
  let low = 0, band = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, g = 2 * Math.sin(Math.PI * Math.min(.22, (typeof freq === "function" ? freq(t) : freq) / sr));
    low += g * band;
    const high = (r() * 2 - 1) - low - band / q;
    band += g * high;
    out[i] = band * (typeof level === "function" ? level(t) : level);
  }
  return out;
}
const add = (into, what, sr, at = 0, gain = 1) => { const o = Math.floor(at * sr); for (let i = 0; i < what.length && o + i < into.length; i++) into[o + i] += what[i] * gain; return into; };
/** Fold the end over the beginning, so that a bed loops without a seam. */
function loop(sr, x, over = .6) {
  const k = Math.floor(sr * over), out = x.slice(0, x.length - k);
  for (let i = 0; i < k; i++) { const p = i / k; out[i] = x[i] * Math.sqrt(p) + x[x.length - k + i] * Math.sqrt(1 - p); }
  return out;
}
/** Take the hiss off the top. */
function soft(sr, x, cut) { const k = 1 - Math.exp(-TAU * cut / sr); let a = 0, b = 0; for (let i = 0; i < x.length; i++) { a += k * (x[i] - a); b += k * (a - b); x[i] = b; } return x; }
/** Bring the loudest sample to `peak`, so that volumes mean the same for all. */
function level(x, peak) { let m = 1e-9; for (const v of x) m = Math.max(m, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] *= peak / m; return x; }

/** A sung note that slides, with a few overtones. */
function voice(sr, seconds, pitch, loud, tones = [1]) {
  const out = new Float32Array(Math.floor(sr * seconds));
  let ph = 0;
  for (let i = 0; i < out.length; i++) { const t = i / sr; ph += TAU * pitch(t) / sr; let v = 0; tones.forEach((a, k) => { v += a * Math.sin(ph * (k + 1)); }); out[i] = v * loud(t); }
  return out;
}
const bump = (t, len, attack = .15) => (t < 0 || t > len ? 0 : t < len * attack ? t / (len * attack) : Math.pow(Math.max(0, 1 - (t - len * attack) / (len * (1 - attack))), 1.6));

/* What the bread sings: [seconds, pitch, length, who]; who is 0 for the big loaf, 1 for the rolls. */
const LOW = [131, 165, 196, 175, 147, 131], BEAT = .42;
export const BREADSONGS = {
  breadhello: [[0, 131, .5, 0], [.5, 165, .5, 0], [1, 196, .8, 0], [1.9, 523, .28, 1], [2.2, 659, .28, 1], [2.5, 784, .7, 1]],
  breadlow: [[0, 131, 1, 0]], breadhigh: [[0, 659, .22, 1], [.24, 784, .22, 1], [.48, 659, .5, 1]],
  breadrow: Array.from({ length: 30 }, (_, i) => [i * .15, i % 3 ? [523, 622, 740, 554, 831][i % 5] : LOW[i % 6] * 1.06, .4, i % 3 ? 1 : 0]),
  breadask: [[0, 131, .5, 0], [.5, 165, .5, 0], [1, 196, 1, 0], [2.4, 523, .4, 1], [2.8, 659, .4, 1], [3.2, 784, 1, 1]],
  breadsong: [...[131, 165, 196, 165].map((h, i) => [i * BEAT, h, .5, 0]), ...[523, 659, 784].map((h, i) => [(4 + i) * BEAT, h, i < 2 ? .4 : .75, 1]), ...[175, 220, 196, 165].map((h, i) => [(8 + i) * BEAT, h, .5, 0]), ...[698, 659, 587].map((h, i) => [(12 + i) * BEAT, h, i < 2 ? .4 : .75, 1]), [16 * BEAT, 131, 1.9, 0], [16 * BEAT, 196, 1.9, 0], [16 * BEAT, 523, 1.9, 1], [16 * BEAT, 659, 1.9, 1]]
};
/** The effects play a little faster or slower each time; this is by how much, for mouths that sing along. */
export const speedAt = (at) => .92 + ((at * 7.3) % 1) * .16;
/** A round "oh" for the big loaf and a small "ee-ah" for the rolls: overtones that are loud where a voice has them. */
function choir(sr, notes) {
  const x = new Float32Array(Math.floor(sr * (Math.max(...notes.map((q) => q[0] + q[2])) + .35)));
  notes.forEach(([at, hz, len, who]) => {
    const form = who ? [[850, 260], [1900, 420]] : [[430, 150], [820, 200]], tones = [];
    for (let k = 1; k * hz < 3600; k++) tones.push(form.reduce((s, [mid, w], i) => s + Math.exp(-(((k * hz - mid) / w) ** 2)) * (i ? .5 : 1), .1 / k));
    const sum = tones.reduce((a, b) => a + b, 0);
    add(x, voice(sr, len + .3, (t) => hz * (1 + .008 * Math.sin(t * 34) * Math.min(1, t * 4) - .03 * Math.exp(-t * 30)), (t) => Math.min(1, t / .05, Math.max(0, (len + .25 - t) / .25)), tones.map((v) => v / sum)), sr, at, who ? .75 : 1);
  });
  return level(soft(sr, x, 4200), .5);
}

export const BEDS = {
  /* gusts, with a thin whistle on top */
  wind(sr) {
    const gust = (t) => .5 + .28 * Math.sin(t * .9) + .2 * Math.sin(t * 2.1 + 1);
    const x = hiss(sr, 9, 11, (t) => 260 + 240 * gust(t), 1.3, gust);
    return level(loop(sr, add(soft(sr, x, 800), hiss(sr, 9, 5, (t) => 820 + 380 * gust(t), 9, (t) => .1 * gust(t) ** 2), sr)), .5);
  },
  birds(sr) {
    const x = hiss(sr, 11, 21, 900, .6, .012), r = random(9);
    for (let at = .3; at < 9.4; at += .8 + r() * 1.7) {
      const kind = r(), base = 2500 + r() * 1700, gain = .35 + r() * .65;
      if (kind < .45) for (let k = 0; k < 3 + Math.floor(r() * 3); k++) add(x, voice(sr, .09, (t) => base * (1.15 - t * 3.2), (t) => bump(t, .085)), sr, at + k * .125, gain * .5);
      else if (kind < .75) { add(x, voice(sr, .2, (t) => base * .85 + 420 * Math.sin(t * 26), (t) => bump(t, .19)), sr, at, gain * .45); add(x, voice(sr, .24, (t) => base * .68 - t * 500, (t) => bump(t, .22)), sr, at + .26, gain * .45); }
      else add(x, voice(sr, .5, (t) => base + 300 * Math.sin(t * 120), (t) => bump(t, .48, .3)), sr, at, gain * .28);
    }
    return level(loop(sr, x), .5);
  },
  /* running water: a soft rush full of small round drops */
  brook(sr) {
    const x = hiss(sr, 8, 31, 1500, .5, .1), r = random(4);
    add(x, hiss(sr, 8, 32, 420, .8, .12), sr);
    for (let i = 0; i < 420; i++) { const f0 = 420 + r() * 1300, len = .025 + r() * .05; add(x, voice(sr, len, (t) => f0 * (1 + t * 9), (t) => bump(t, len, .1)), sr, r() * 7.9, .03 + r() * .1); }
    return level(loop(sr, x), .5);
  },
  fire(sr) {
    const x = hiss(sr, 8, 41, 130, .8, (t) => .5 + .2 * Math.sin(t * 5) * Math.sin(t * 1.7)), r = random(12);
    for (let i = 0; i < 95; i++) { const len = .004 + r() ** 3 * .03; add(x, hiss(sr, len, 50 + i, 900 + r() * 2600, 1.2, (t) => (1 - t / len) ** 2), sr, r() * 7.8, .3 + r() ** 3 * 2.4); }
    return level(loop(sr, x), .5);
  },
  /* an old diesel, heard from inside: a low hum that wobbles, and road under it */
  engine(sr) {
    const hum = voice(sr, 7, (t) => 52 + 1.6 * Math.sin(t * 1.8), (t) => .6 + .12 * Math.sin(t * 23), [1, .55, .5, .2, .22, .08]);
    return level(loop(sr, add(soft(sr, hum, 420), hiss(sr, 7, 171, 150, .8, .9), sr)), .5);
  },
  rain(sr) {
    const x = soft(sr, hiss(sr, 8, 181, 2600, .5, .5), 4200), r = random(19);
    for (let i = 0; i < 260; i++) { const len = .02 + r() * .03, f0 = 700 + r() * 1500; add(x, voice(sr, len, (t) => f0 * (1 + t * 7), (t) => bump(t, len, .1)), sr, r() * 7.8, .04 + r() * .13); }
    return level(loop(sr, x), .5);
  },
  /* slow waves: each one swells, breaks and runs out */
  sea(sr) {
    const swell = (t) => .18 + .82 * Math.max(0, Math.sin(t * TAU / 4.7)) ** 2.2, x = soft(sr, hiss(sr, 10, 241, (t) => 420 + 700 * swell(t), .6, swell), 1900);
    return level(loop(sr, add(x, hiss(sr, 10, 242, 160, .8, .25), sr)), .5);
  },
  /* the same sea in bad weather, with wind and rain on top */
  storm(sr) {
    const gust = (t) => .55 + .25 * Math.sin(t * 1.3) + .2 * Math.sin(t * 3.1 + 2), x = hiss(sr, 9, 251, (t) => 300 + 420 * gust(t), 1.1, gust);
    add(x, hiss(sr, 9, 252, 120, .9, (t) => .5 + .5 * Math.sin(t * 1.9) ** 2), sr); add(x, soft(sr, hiss(sr, 9, 253, 2400, .5, .35), 3600), sr);
    return level(loop(sr, x), .5);
  },
  /* a fridge that has been running for years */
  hum(sr) { return level(loop(sr, add(voice(sr, 6, () => 100, (t) => .5 + .06 * Math.sin(t * 5), [1, .5, .16, .1]), hiss(sr, 6, 261, 240, .8, .14), sr)), .4); },
  /* people talking a room away, and corn popping in its machine */
  foyer(sr) {
    const x = soft(sr, hiss(sr, 9, 321, 380, .7, .22), 700), r = random(57);
    for (let i = 0; i < 70; i++) { const f0 = 115 + r() * 130, len = .12 + r() * .2, bend = r() * 60 - 30; add(x, voice(sr, len, (t) => f0 + bend * t * 5, (t) => bump(t, len, .3), [1, .6, .5, .3, .12]), sr, r() * 8.6, .05 + r() * .07); }
    soft(sr, x, 900);
    for (let i = 0; i < 26; i++) add(x, hiss(sr, .02, 330 + i, 900 + r() * 700, 1.6, (t) => (1 - t / .02) ** 2), sr, r() * 8.8, .1 + r() * .16);
    return level(loop(sr, x), .5);
  },
  /* a tall clock in a quiet room */
  clock(sr) { const x = new Float32Array(sr * 4); for (let i = 0; i < 4; i++) { add(x, hiss(sr, .03, 341 + i % 2, i % 2 ? 900 : 1300, 4, (t) => (1 - t / .03) ** 2), sr, i + .05); add(x, voice(sr, .12, () => (i % 2 ? 190 : 240), (t) => Math.exp(-t * 45)), sr, i + .05, .5); } return level(x, .5); },
  /* a quiet office behind a wall: air, a keyboard now and then */
  office(sr) {
    const x = add(soft(sr, hiss(sr, 9, 411, 300, .7, .3), 700), voice(sr, 9, () => 120, () => .02), sr), r = random(413);
    for (let at = .6; at < 8.2; at += .12 + (r() < .16 ? .9 : r() * .12)) add(x, hiss(sr, .012, 414 + Math.floor(at * 10), 1500 + r() * 900, 1.6, (t) => (1 - t / .012) ** 2), sr, at, .1 + r() * .12);
    return level(loop(sr, x), .5);
  },
  /* a windmill at work: wooden cogs and a slow groan */
  mill(sr) {
    const x = soft(sr, hiss(sr, 6.6, 421, 180, .8, (t) => .5 + .2 * Math.sin(t * TAU / 2)), 500);
    for (let i = 0; i < 20; i++) { const at = .05 + i * .32; add(x, voice(sr, .14, () => (i % 2 ? 128 : 150), (t) => Math.exp(-t * 32), [1, .5, .2]), sr, at, .55); add(x, hiss(sr, .03, 422 + i, 800, 1.6, (t) => (1 - t / .03) ** 2), sr, at, .5); }
    return level(loop(sr, x), .5);
  },
  /* a washing machine: the drum turns, the water goes with it */
  washer(sr) { const x = voice(sr, 6.6, () => 61, (t) => .3 + .12 * Math.sin(t * TAU), [1, .5, .3]); add(x, hiss(sr, 6.6, 351, (t) => 420 + 260 * Math.sin(t * TAU), .8, (t) => .3 + .5 * Math.max(0, Math.sin(t * TAU)) ** 2), sr); return level(loop(sr, soft(sr, x, 1300)), .5); },
  /* a street behind glass: cars come and go */
  street(sr) {
    const pass = (t, at, len) => Math.max(0, 1 - Math.abs(t - at) / len) ** 1.6, cars = (t) => .16 + .8 * pass(t, 2.1, 1.5) + .6 * pass(t, 5.2, 1.7) + .7 * pass(t, 8, 1.2);
    return level(loop(sr, soft(sr, add(hiss(sr, 10, 481, (t) => 260 + 260 * cars(t), .7, cars), voice(sr, 10, (t) => 74 + 8 * Math.sin(t * .9), (t) => .16 * cars(t), [1, .6, .4]), sr), 700)), .5);
  },
  /* a party behind a door: a bass, a soft beat, people talking */
  party(sr) {
    const step = .25, x = soft(sr, hiss(sr, 8.6, 521, 420, .7, .1), 800), r = random(523), bass = [110, 110, 165, 110, 87.3, 87.3, 131, 87.3];
    for (let i = 0; i < 32; i++) { if (i % 2 === 0) add(x, voice(sr, .3, () => bass[(i / 2) % 8] * (i < 16 ? 1 : .89), (t) => Math.min(1, t / .01) * Math.exp(-t * 9), [1, .4, .15]), sr, i * step, .5); if (i % 4 === 0) add(x, voice(sr, .16, (t) => 95 - 260 * t, (t) => Math.exp(-t * 26)), sr, i * step, .7); }
    for (let i = 0; i < 46; i++) { const f0 = 130 + r() * 150, len = .12 + r() * .2; add(x, voice(sr, len, (t) => f0 + 40 * Math.sin(t * 9), (t) => bump(t, len, .3), [1, .6, .5, .3]), sr, r() * 8, .05 + r() * .06); }
    return level(loop(sr, soft(sr, x, 700)), .5);
  },
  /* an old radio in a big room: a slow waltz, sixteen bars, with a crackle under it */
  waltz(sr) {
    const beat = .42, x = new Float32Array(Math.floor(sr * (beat * 48 + .6))), r = random(561), roots = [131, 131, 196, 196, 147, 196, 131, 131, 175, 175, 131, 131, 147, 196, 131, 131];
    const tune = [[0, 659, 2], [2, 698, 1], [3, 784, 2], [5, 659, 1], [6, 587, 2], [8, 659, 1], [9, 494, 3], [12, 587, 2], [14, 659, 1], [15, 698, 2], [17, 587, 1], [18, 523, 2], [20, 659, 1], [21, 784, 3], [24, 880, 2], [26, 784, 1], [27, 698, 2], [29, 880, 1], [30, 784, 2], [32, 659, 1], [33, 523, 3], [36, 587, 1], [37, 698, 1], [38, 880, 1], [39, 784, 2], [41, 494, 1], [42, 523, 3], [45, 784, 1], [46, 659, 1], [47, 523, 1]];
    roots.forEach((hz, i) => { add(x, voice(sr, .5, () => hz, (t) => Math.min(1, t / .01) * Math.exp(-t * 6), [1, .5, .2]), sr, i * 3 * beat, .7); [1, 2].forEach((k) => [2, hz === 147 || hz === 175 ? 2.4 : 2.52, 3].forEach((m) => add(x, voice(sr, .24, () => hz * m, (t) => Math.min(1, t / .01) * Math.exp(-t * 13), [1, .4, .2]), sr, (i * 3 + k) * beat, .17))); });
    tune.forEach(([b, hz, len]) => add(x, voice(sr, len * beat + .08, (t) => hz * (1 + .006 * Math.sin(t * 34) * Math.min(1, t * 4)), (t) => Math.min(1, t / .04, Math.max(0, (len * beat + .08 - t) / .1)) * (.75 + .25 * Math.exp(-t * 3)), [1, .12, .4, .05, .16]), sr, b * beat, .42));
    for (let i = 0; i < 60; i++) add(x, hiss(sr, .006, 562 + i, 1800, 1.2, (t) => 1 - t / .006), sr, r() * 20, .12 * r());
    const k = Math.floor(sr * .6); return level(soft(sr, x, 2600).slice(0, x.length - k), .5);
  },
  /* a quiet town at night: air, and a cricket or two */
  night(sr) {
    const x = hiss(sr, 9, 191, 240, .7, .3), r = random(23);
    for (let at = .4; at < 8; at += .9 + r() * .9) for (let k = 0; k < 4; k++) add(x, voice(sr, .05, () => 3900 + (at % 1) * 200, (t) => bump(t, .045, .3)), sr, at + k * .075, .075);
    return level(loop(sr, x), .5);
  }
};

export const CUES = {
  breadhello: (sr) => choir(sr, BREADSONGS.breadhello), breadlow: (sr) => choir(sr, BREADSONGS.breadlow), breadhigh: (sr) => choir(sr, BREADSONGS.breadhigh),
  breadrow: (sr) => choir(sr, BREADSONGS.breadrow), breadask: (sr) => choir(sr, BREADSONGS.breadask), breadsong: (sr) => choir(sr, BREADSONGS.breadsong),
  /* a rocket: up with a whistle, a bang behind the window, and sparks */
  rocket(sr) {
    const x = new Float32Array(Math.floor(sr * 2.4)), r = random(531);
    add(x, voice(sr, .7, (t) => 700 + 900 * t, (t) => .12 * bump(t, .7, .6)), sr); add(x, soft(sr, hiss(sr, .9, 532, 190, .8, (t) => 1.6 * Math.exp(-t * 7)), 700), sr, .72);
    for (let i = 0; i < 60; i++) add(x, hiss(sr, .012, 533 + i, 1500 + r() * 2000, 1.4, (t) => (1 - t / .012) ** 2), sr, .95 + r() ** 1.5 * 1.3, .12 + r() * .16);
    return level(x, .6);
  },
  /* somebody loses his footing on ice, and sits down */
  slip(sr) { const x = new Float32Array(Math.floor(sr * .95)); add(x, voice(sr, .4, (t) => 420 + 1300 * t, (t) => .5 * bump(t, .38, .5), [1, .2]), sr); add(x, soft(sr, hiss(sr, .4, 541, 200, .8, (t) => 2.4 * bump(t, .36, .05)), 800), sr, .5); return level(x, .55); },
  /* a bowl on ice */
  glide(sr) { return level(soft(sr, hiss(sr, 1.9, 551, (t) => 900 + 500 * Math.sin(t * 2), 1.6, (t) => bump(t, 1.85, .15) * (.8 + .2 * Math.sin(t * 40))), 2200), .4); },
  /* a boot in deep snow: many tiny cracks under a dull press */
  snow(sr) {
    const x = hiss(sr, .3, 61, 300, .9, (t) => .8 * bump(t, .26, .25)), r = random(62);
    for (let i = 0; i < 46; i++) { const p = r(); add(x, hiss(sr, .008, 70 + i, 1400 + r() * 2400, 1.4, (t) => 1 - t / .008), sr, .015 + p * .2, .25 + r() * .8 * (1 - p)); }
    return level(x, .7);
  },
  grass(sr) { return level(add(hiss(sr, .22, 81, 2300, .7, (t) => bump(t, .2, .3)), hiss(sr, .1, 82, 170, 1, (t) => 2 * bump(t, .09)), sr), .6); },
  paws(sr) { const x = new Float32Array(Math.floor(sr * .34)); [0, .09, .2].forEach((at, i) => add(x, hiss(sr, .06, 90 + i, 900, .8, (t) => bump(t, .05)), sr, at, 1 - i * .2)); return level(x, .5); },
  /* pencil on paper: strokes back and forth */
  pencil(sr) { return level(hiss(sr, 1.1, 101, (t) => 3100 + 700 * Math.sin(t * 19), 1.1, (t) => Math.max(0, Math.sin(t * 19)) ** .6 * (.6 + .4 * Math.sin(t * 7)) * bump(t, 1.08, .08) ** .3), .5); },
  paper(sr) { const x = new Float32Array(Math.floor(sr * .5)), r = random(7); for (let i = 0; i < 70; i++) { const p = r(); add(x, hiss(sr, .012, 200 + i, 1800 + r() * 3600, .9, (t) => 1 - t / .012), sr, p * .42, (.2 + r()) * Math.sin(p * Math.PI)); } return level(x, .55); },
  /* a small wooden mallet note, for a dot on the map */
  dot(sr) { return level(voice(sr, .7, () => 784, (t) => Math.exp(-t * 9), [1, .05, .18, .04]), .5); },
  page(sr) { return level(hiss(sr, .42, 121, (t) => 700 + 3400 * t, .8, (t) => bump(t, .4, .55)), .45); },
  /* latch, then hinges that stick and slip */
  door(sr) {
    const x = new Float32Array(Math.floor(sr * 1.15));
    [0, .07].forEach((at, i) => { add(x, hiss(sr, .03, 131 + i, 1700, 2, (t) => (1 - t / .03) ** 2), sr, at, 1.3); add(x, voice(sr, .07, () => 190, (t) => Math.exp(-t * 60)), sr, at, .5); });
    let ph = 0;
    for (let i = 0; i < sr * .8; i++) { const t = i / sr; ph += (52 + 46 * Math.sin(t * 3.4) + 9 * Math.sin(t * 31)) / sr; const p = ph % 1; x[Math.floor(sr * .22) + i] += (Math.exp(-p * 14) * Math.sin(p * 46) + Math.exp(-p * 20) * Math.sin(p * 83) * .6) * .42 * bump(t, .8, .3); }
    return level(x, .6);
  },
  /* one short, thin yap */
  yap(sr) {
    const tone = voice(sr, .2, (t) => 560 + 520 * Math.sin(Math.min(1, t / .16) * Math.PI), (t) => bump(t, .18, .12), [1, .7, .5, .3, .2, .1]);
    return level(add(tone, hiss(sr, .18, 151, 1500, .8, (t) => .7 * bump(t, .16, .1)), sr), .5);
  },
  /* breathing in and out, asleep */
  /* air brakes, then two door leaves folding */
  busdoor(sr) { const x = hiss(sr, .95, 201, (t) => 3600 - 2200 * t, .7, (t) => bump(t, .5, .06)); return level(add(x, hiss(sr, .14, 202, 210, 1.2, (t) => 3 * bump(t, .13, .08)), sr, .62), .5); },
  punch(sr) { const x = new Float32Array(Math.floor(sr * .2)); [[0, 1500, .7], [.075, 820, 1]].forEach(([at, hz, g], i) => { add(x, hiss(sr, .03, 211 + i, hz, 2.2, (t) => (1 - t / .03) ** 2), sr, at, g * 1.4); add(x, voice(sr, .06, () => hz * .3, (t) => Math.exp(-t * 70)), sr, at, g * .5); }); return level(x, .6); },
  bark(sr) { const tone = voice(sr, .26, (t) => 250 + 190 * Math.sin(Math.min(1, t / .2) * Math.PI), (t) => bump(t, .22, .1), [1, .9, .8, .55, .4, .3, .2]); return level(add(tone, hiss(sr, .22, 221, 800, .8, (t) => 1.1 * bump(t, .19, .08)), sr), .55); },
  /* a drop on cloth */
  drip(sr) { return level(add(voice(sr, .12, (t) => 520 + 1900 * t, (t) => bump(t, .1, .1)), hiss(sr, .05, 231, 600, .9, (t) => .5 * bump(t, .045)), sr), .4); },
  /* a spoon on a dish */
  clink(sr) { return level(voice(sr, .7, () => 2150, (t) => Math.exp(-t * 11), [1, 0, .35, .12]), .35); },
  /* a heavy lever */
  lever(sr) { const x = new Float32Array(Math.floor(sr * .22)); [[0, 900, .7], [.06, 420, 1]].forEach(([at, hz, g], i) => { add(x, hiss(sr, .04, 271 + i, hz, 2, (t) => (1 - t / .04) ** 2), sr, at, g * 1.3); add(x, voice(sr, .11, () => hz * .32, (t) => Math.exp(-t * 34)), sr, at, g * .6); }); return level(x, .6); },
  /* a bang, and glass coming down after it */
  crash(sr) {
    const x = hiss(sr, 1.3, 281, 340, .7, (t) => 1.8 * bump(t, .45, .02)), r = random(83);
    for (let i = 0; i < 42; i++) { const f0 = 2100 + r() * 3800, len = .05 + r() * .16; add(x, voice(sr, len, () => f0, (t) => Math.exp(-t * 28), [1, .3]), sr, .04 + r() ** 1.6 * .95, .05 + r() * .13); }
    return level(x, .7);
  },
  thunder(sr) { return level(soft(sr, hiss(sr, 2.6, 291, 130, .7, (t) => bump(t, 2.5, .06) * (.65 + .35 * Math.sin(t * 17) * Math.sin(t * 6.3))), 420), .7); },
  splash(sr) { const x = hiss(sr, .9, 301, (t) => 1500 - 900 * t, .6, (t) => bump(t, .85, .07)), r = random(37); for (let i = 0; i < 22; i++) { const f0 = 500 + r() * 900; add(x, voice(sr, .05, (t) => f0 * (1 + t * 8), (t) => bump(t, .045, .1)), sr, .12 + r() * .6, .12 * r()); } return level(x, .55); },
  horn(sr) { return level(soft(sr, voice(sr, 1.6, () => 138, (t) => bump(t, 1.55, .12) ** .5, [1, .8, .7, .5, .35, .2]), 900), .5); },
  /* a long call from under the water */
  whale(sr) { return level(add(voice(sr, 2.1, (t) => 170 + 120 * Math.sin(Math.min(1, t / 1.7) * Math.PI) + 5 * Math.sin(t * 32), (t) => bump(t, 2, .3), [1, .35, .12]), voice(sr, 1.7, (t) => 255 + 110 * Math.sin(t * 2.3), (t) => .25 * bump(t, 1.6, .4)), sr, .3), .45); },
  /* two notes at the flat door */
  doorbell(sr) { const x = new Float32Array(Math.floor(sr * 1.7)); [[0, 698.5], [.48, 554.4]].forEach(([at, hz]) => add(x, voice(sr, 1.15, () => hz, (t) => Math.exp(-t * 4.2), [1, .12, .22, .05]), sr, at)); return level(x, .5); },
  /* a hand in a tub of popcorn, and then in the mouth */
  popcorn(sr) { const x = new Float32Array(Math.floor(sr * .6)), r = random(361); for (let i = 0; i < 44; i++) { const p = r(); add(x, hiss(sr, .018, 362 + i, 600 + r() * 1500, 1.2, (t) => 1 - t / .018), sr, p * .55, (.2 + r()) * Math.sin(p * Math.PI)); } return level(x, .5); },
  crunch(sr) { const x = new Float32Array(Math.floor(sr * .5)), r = random(371); [0, .2, .36].forEach((at) => { for (let i = 0; i < 12; i++) add(x, hiss(sr, .012, 372 + i, 1100 + r() * 1600, 1.3, (t) => 1 - t / .012), sr, at + r() * .07, .3 + r() * .7); }); return level(x, .45); },
  /* wood that grows too fast: it creaks, then a plank gives way */
  grow(sr) {
    const x = new Float32Array(Math.floor(sr * 1.3)); let ph = 0;
    for (let i = 0; i < sr * .95; i++) { const t = i / sr; ph += (34 + 70 * t + 12 * Math.sin(t * 23)) / sr; const p = ph % 1; x[i] = Math.exp(-p * 12) * Math.sin(p * 40) * .5 * bump(t, .95, .7); }
    [.92, .98, 1.07].forEach((at, i) => { add(x, hiss(sr, .05, 381 + i, 700 + i * 300, 1.6, (t) => (1 - t / .05) ** 2), sr, at, 1.3 - i * .3); add(x, voice(sr, .12, () => 150 - i * 20, (t) => Math.exp(-t * 40)), sr, at, .5); });
    return level(x, .6);
  },
  /* water out of a can */
  pour(sr) { const x = hiss(sr, 1.3, 391, 1300, .6, (t) => .4 * bump(t, 1.25, .2)), r = random(392); for (let i = 0; i < 60; i++) { const f0 = 500 + r() * 1100; add(x, voice(sr, .04, (t) => f0 * (1 + t * 8), (t) => bump(t, .038, .1)), sr, r() * 1.2, .2 * r()); } return level(x, .45); },
  /* two knuckles on a door */
  knock(sr) { const x = new Float32Array(Math.floor(sr * .5)); [0, .2].forEach((at, i) => { add(x, voice(sr, .13, () => 175 - i * 8, (t) => Math.exp(-t * 38), [1, .5, .2]), sr, at); add(x, hiss(sr, .03, 401 + i, 900, 1.5, (t) => (1 - t / .03) ** 2), sr, at, .7); }); return level(x, .6); },
  /* a small brass bell */
  bell(sr) { const x = new Float32Array(Math.floor(sr * 1.5)); [0, .17, .34, .5].forEach((at, i) => [1, 2.76, 5.4].forEach((m, k) => add(x, voice(sr, 1, () => 1180 * m, (t) => Math.exp(-t * (6 + k * 5))), sr, at, [.6, .3, .1][k] * (1 - i * .17)))); return level(x, .5); },
  /* a cheerful bar and a half on the trumpet */
  trumpet(sr) {
    const x = new Float32Array(Math.floor(sr * 2.4));
    [[0, 392, .2], [.22, 523.3, .2], [.44, 659.3, .2], [.66, 784, .42], [1.12, 659.3, .2], [1.34, 784, .8]].forEach(([at, hz, len]) => add(x, voice(sr, len, (t) => hz * (1 + .006 * Math.sin(t * 36) * Math.min(1, t * 5)), (t) => Math.min(1, t / .025, (len - t) / .05), [.7, 1, .85, .6, .4, .25, .14, .08]), sr, at));
    return level(soft(sr, x, 3600), .5);
  },
  /* a telephone two rooms away */
  phone(sr) { const x = new Float32Array(Math.floor(sr * 1.5)); [0, .62].forEach((at) => add(x, voice(sr, .42, (t) => (Math.floor(t * 22) % 2 ? 660 : 830), (t) => Math.min(1, t / .02, (.42 - t) / .05), [1, .2, .1]), sr, at)); return level(soft(sr, x, 1700), .4); },
  /* a gust that takes something with it */
  gust(sr) { return level(add(soft(sr, hiss(sr, 1.5, 431, (t) => 320 + 1100 * Math.sin(Math.min(1, t / 1.3) * Math.PI), 1.2, (t) => bump(t, 1.45, .4)), 1800), hiss(sr, 1.4, 432, (t) => 900 + 500 * Math.sin(t * 3), 12, (t) => .12 * bump(t, 1.35, .45)), sr), .55); },
  /* somebody whistling who has no mouth */
  whistle(sr) { return level(add(voice(sr, 1.9, (t) => 880 + 190 * Math.sin(t * 3.4) + 9 * Math.sin(t * 34), (t) => bump(t, 1.85, .3), [1, .06]), hiss(sr, 1.9, 441, (t) => 880 + 190 * Math.sin(t * 3.4), 9, (t) => .1 * bump(t, 1.85, .3)), sr), .4); },
  /* four bars of a dance on a fiddle */
  jig(sr) {
    const notes = [[0, 587, 1], [1, 740, 1], [2, 880, 1], [3, 740, 1], [4, 880, 1], [5, 740, 1], [6, 784, 1], [7, 659, 1], [8, 784, 1], [9, 988, 1], [10, 784, 1], [11, 659, 1], [12, 740, 1], [13, 880, 1], [14, 740, 1], [15, 659, 1], [16, 554, 1], [17, 659, 1], [18, 587, 3]], step = .165, x = new Float32Array(Math.floor(sr * step * 22));
    notes.forEach(([i, hz, len]) => add(x, voice(sr, step * len + .04, (t) => hz * (1 + .005 * Math.sin(t * 38)), (t) => Math.min(1, t / .02) * Math.exp(-t * 3 / len) * Math.min(1, (step * len + .04 - t) / .03), [1, .55, .42, .25, .14, .07]), sr, i * step));
    for (let i = 0; i < 21; i += 3) add(x, voice(sr, .2, () => (i % 6 ? 220 : 147), (t) => Math.exp(-t * 18), [1, .4, .1]), sr, i * step, .9);
    return level(soft(sr, x, 3800), .5);
  },
  /* a sheep, not very interested */
  baa(sr) { return level(soft(sr, voice(sr, .85, (t) => 300 - 60 * t + 13 * Math.sin(t * 58), (t) => bump(t, .82, .12) * (.72 + .28 * Math.sin(t * 58)), [1, .8, .75, .6, .4, .3, .18]), 2300), .45); },
  /* up over something, light as a feather */
  hop(sr) { return level(voice(sr, .3, (t) => 330 + 900 * Math.sin(Math.min(1, t / .26) * Math.PI / 2), (t) => bump(t, .28, .2), [1, .12]), .4); },
  /* landing in something very soft */
  fluff(sr) { return level(add(soft(sr, hiss(sr, .7, 451, 420, .7, (t) => bump(t, .66, .12)), 900), voice(sr, .3, (t) => 120 - 120 * t, (t) => .5 * bump(t, .28, .1)), sr), .5); },
  yawn(sr) { return level(add(soft(sr, voice(sr, 1.3, (t) => 210 + 130 * Math.sin(Math.min(1, t / 1.1) * Math.PI), (t) => bump(t, 1.25, .35), [1, .5, .3, .14]), 1100), soft(sr, hiss(sr, 1.3, 461, 700, .8, (t) => .5 * bump(t, 1.25, .4)), 1300), sr), .4); },
  /* a light switch */
  click(sr) { return level(add(hiss(sr, .05, 471, 1500, 2.4, (t) => (1 - t / .05) ** 3), voice(sr, .06, () => 320, (t) => Math.exp(-t * 80)), sr, 0, .5), .45); },
  /* a music box: eight slow bars that go to sleep */
  musicbox(sr) {
    const notes = [[0, 1047], [1, 1319], [2, 1568], [3, 1397], [4, 1319], [5, 1175], [6, 1319], [7, 1047], [8, 1175], [9, 988], [10, 1047]], x = new Float32Array(Math.floor(sr * 7.6));
    notes.forEach(([i, hz]) => { const at = i * .5 + i * i * .012; add(x, voice(sr, 1.4, () => hz, (t) => Math.exp(-t * 3.6), [1, .04, .22, .03, .06]), sr, at); if (i % 3 === 0) add(x, voice(sr, 1.6, () => hz / 4, (t) => Math.exp(-t * 3), [1, .2]), sr, at, .5); });
    return level(x, .45);
  },
  /* an ice cream van on its way */
  jingle(sr) {
    const notes = [[0, 1047], [1, 1319], [2, 1568], [3, 1319], [4, 1760], [5, 1568], [6, 1319], [8, 1175], [9, 1319], [10, 1397], [11, 1175], [12, 1568], [14, 1047]], x = new Float32Array(Math.floor(sr * 3.5));
    notes.forEach(([i, hz]) => { add(x, voice(sr, .8, () => hz, (t) => Math.exp(-t * 6), [1, .1, .3, .05, .12]), sr, i * .185); if (i % 4 === 0) add(x, voice(sr, .6, () => hz / 2, (t) => Math.exp(-t * 7), [1, .2]), sr, i * .185, .4); });
    return level(x, .45);
  },
  /* a stork says hello with its beak */
  clatter(sr) { const x = new Float32Array(Math.floor(sr * .95)); for (let i = 0; i < 13; i++) { const at = i * .062; add(x, voice(sr, .05, () => 620 + (i % 3) * 40, (t) => Math.exp(-t * 90), [1, .6, .3]), sr, at, 1 - i * .045); add(x, hiss(sr, .02, 491 + i, 1500, 2, (t) => (1 - t / .02) ** 2), sr, at, .9 - i * .04); } return level(x, .5); },
  /* a lift has arrived */
  ding(sr) { return level(voice(sr, 1.4, () => 880, (t) => Math.exp(-t * 3.4), [1, .25, .1, .06]), .45); },
  /* its two doors slide */
  slide(sr) { return level(add(soft(sr, hiss(sr, .9, 501, (t) => 500 + 500 * t, .7, (t) => bump(t, .85, .35)), 1400), hiss(sr, .08, 502, 260, 1.2, (t) => 1.6 * bump(t, .07, .08)), sr, .78), .45); },
  /* a rubber seal letting go */
  fridge(sr) { return level(add(hiss(sr, .3, 311, (t) => 500 + 900 * t, .9, (t) => bump(t, .26, .1)), voice(sr, .12, () => 95, (t) => Math.exp(-t * 30)), sr, .02), .5); },
  /* a cow has an opinion */
  moo(sr) { return level(soft(sr, voice(sr, 1.5, (t) => 118 + 46 * Math.sin(Math.min(1, t / .9) * Math.PI / 2) - 30 * Math.max(0, t - 1), (t) => bump(t, 1.45, .2) ** .7, [1, .9, .8, .55, .4, .25, .15]), 900), .5); },
  /* something heavy that dances */
  thump(sr) { return level(add(voice(sr, .3, (t) => 90 - 110 * t, (t) => Math.exp(-t * 15), [1, .4]), soft(sr, hiss(sr, .2, 571, 260, .9, (t) => bump(t, .18, .05)), 700), sr), .6); },
  /* a child laughs, and then more people */
  giggle(sr) { const x = new Float32Array(Math.floor(sr * 1.25)); [0, .15, .3, .45, .62, .8].forEach((at, i) => add(x, voice(sr, .14, (t) => 560 - i * 22 - 620 * t, (t) => bump(t, .13, .2), [1, .6, .5, .2, .1]), sr, at, 1 - i * .11)); return level(soft(sr, x, 2600), .4); },
  laugh(sr) { const x = new Float32Array(Math.floor(sr * 2.3)), r = random(581); for (let w = 0; w < 7; w++) { const f0 = [130, 220, 260, 150, 310, 200, 420][w], from = w * .12, every = .15 + r() * .05; for (let i = 0; i < 8; i++) add(x, voice(sr, .13, (t) => f0 * (1.12 - i * .03 - t * 1.1), (t) => bump(t, .12, .2), [1, .8, .7, .45, .25, .12]), sr, from + i * every, (.8 - i * .08) * (.5 + r() * .5)); } return level(soft(sr, x, 1900), .45); },
  /* a wheel that needs oil */
  squeak(sr) { const x = new Float32Array(Math.floor(sr * 2.3)); [0, .34, .74, 1.2, 1.76].forEach((at, i) => { add(x, voice(sr, .2, (t) => 980 + 420 * Math.sin(t * 17) - i * 40, (t) => bump(t, .18, .4), [1, .5, .35, .15]), sr, at, 1 - i * .17); add(x, hiss(sr, .05, 601 + i, 1300, 1.4, (t) => (1 - t / .05) ** 2), sr, at + .17, .5 - i * .08); }); return level(soft(sr, x, 3000), .4); },
  /* a pencil writes one figure */
  scratch(sr) { return level(hiss(sr, .24, 611, (t) => 2700 + 800 * Math.sin(t * 30), 1.1, (t) => bump(t, .23, .2) * (.6 + .4 * Math.sin(t * 40))), .45); },
  /* ten keys of a telephone, pressed fast */
  keys(sr) { const x = new Float32Array(Math.floor(sr * 1.25)); [[697, 1336], [697, 1209], [852, 1209], [697, 1209], [697, 1477], [852, 1477], [697, 1336], [941, 1336], [941, 1336]].forEach(([a, b], i) => { [a, b].forEach((hz) => add(x, voice(sr, .1, () => hz, (t) => Math.min(1, t / .008, (.1 - t) / .015)), sr, i * .13, .5)); }); return level(soft(sr, x, 2400), .4); },
  /* what you hear while it rings at the other end, twice */
  dialtone(sr) { const x = new Float32Array(Math.floor(sr * 3.1)); [0, 2].forEach((at) => add(x, voice(sr, 1, () => 425, (t) => Math.min(1, t / .02, (1 - t) / .04), [1, .15]), sr, at)); return level(soft(sr, x, 1500), .35); },
  /* an old telephone with a bell in it */
  oldphone(sr) { const x = new Float32Array(Math.floor(sr * 2.2)); [0, .95].forEach((at) => { for (let i = 0; i < 15; i++) add(x, voice(sr, .3, () => (i % 2 ? 1320 : 1570), (t) => Math.exp(-t * 16), [1, .3, .2]), sr, at + i * .045, .5); }); return level(soft(sr, x, 3200), .45); },
  /* a duck has something to say */
  quack(sr) { const x = new Float32Array(Math.floor(sr * .5)); [0, .2].forEach((at, i) => add(x, voice(sr, .17, (t) => 330 - 420 * t, (t) => bump(t, .16, .12), [.6, 1, .9, .8, .6, .5, .35, .2]), sr, at, 1 - i * .3)); return level(soft(sr, x, 2600), .45); },
  /* wild geese, high up */
  geese(sr) { const x = new Float32Array(Math.floor(sr * 2.8)), r = random(621); for (let i = 0; i < 9; i++) { const f0 = 420 + r() * 160; add(x, voice(sr, .22, (t) => f0 * (t < .07 ? .8 : 1.15 - t * .6), (t) => bump(t, .21, .2), [1, .9, .6, .4, .2]), sr, i * .27 + r() * .1, .4 + r() * .6); } return level(soft(sr, x, 1700), .4); },
  /* a balloon goes off */
  pop(sr) { return level(add(hiss(sr, .14, 631, 900, .7, (t) => 2 * Math.exp(-t * 38)), voice(sr, .1, (t) => 260 - 900 * t, (t) => Math.exp(-t * 42)), sr, 0, .6), .6); },
  /* small wheels on a track, faster and faster */
  rolling(sr) { const x = soft(sr, hiss(sr, 3.2, 641, (t) => 180 + 110 * t, .8, (t) => .25 + .2 * t), 900); for (let t = .05, k = 0; t < 3.1; t += .3 - t * .066, k++) add(x, hiss(sr, .05, 642 + k, 380, 1.5, (u) => 1.4 * (1 - u / .05) ** 2), sr, t); for (let i = 0; i < sr * .15; i++) x[x.length - 1 - i] *= i / (sr * .15); return level(x, .5); },
  /* a boat goes through a wooden wall */
  smash(sr) { const x = hiss(sr, 1.2, 661, 260, .8, (t) => 2 * bump(t, .5, .02)); [0, .06, .15, .3, .48, .7].forEach((at, i) => { add(x, hiss(sr, .07, 662 + i, 500 + i * 160, 1.5, (t) => (1 - t / .07) ** 2), sr, at, 1.8 - i * .22); add(x, voice(sr, .16, () => 170 - i * 9, (t) => Math.exp(-t * 30), [1, .5, .3]), sr, at, .8 - i * .1); }); return level(soft(sr, x, 2200), .65); },
  hammer(sr) { return level(add(voice(sr, .2, () => 240, (t) => Math.exp(-t * 32), [1, .6, .4, .2]), hiss(sr, .04, 671, 1300, 1.6, (t) => (1 - t / .04) ** 2), sr), .5); },
  /* many people breathe in, and then blow */
  breath(sr) { return level(soft(sr, hiss(sr, 1.2, 681, (t) => 700 + 900 * t, .7, (t) => bump(t, 1.15, .8)), 2600), .4); },
  puff(sr) { return level(soft(sr, hiss(sr, 2.6, 691, (t) => 900 - 180 * t, .7, (t) => bump(t, 2.5, .1) ** .7), 2000), .5); },
  purr(sr) { return level(soft(sr, hiss(sr, 1.5, 161, 420, .9, (t) => (t < .7 ? bump(t, .7, .5) : .7 * bump(t - .8, .7, .5))), 900), .35); }
};

/** No clicks: a cue starts and ends in silence. */
export function cue(name, sr) {
  const x = CUES[name](sr), k = Math.floor(sr * .003), e = Math.floor(sr * .03);
  for (let i = 0; i < k; i++) x[i] *= i / k;
  for (let i = 0; i < e; i++) x[x.length - 1 - i] *= i / e;
  return x;
}

/** Plays a scene's sounds through one gain node. */
export function effects(wanted) {
  const beds = wanted.beds || [], cues = wanted.cues || [], made = {};
  let ctx = null, out = null;
  const buffer = (key, make) => {
    if (!made[key]) { const x = make(ctx.sampleRate); made[key] = ctx.createBuffer(1, x.length, ctx.sampleRate); made[key].copyToChannel(x, 0); }
    return made[key];
  };
  const running = beds.map(() => null);
  return {
    attach(context, node) { ctx = context; out = node; },
    /** Called on every frame while playing. */
    tick(before, t) {
      if (!ctx) return;
      beds.forEach(([name, from, to, volume], i) => {
        const on = t >= from && t < to;
        if (on && !running[i]) {
          const s = ctx.createBufferSource(), g = ctx.createGain();
          s.buffer = buffer("bed " + name, BEDS[name]); s.loop = true; g.gain.value = 0;
          s.connect(g).connect(out); s.start(0, (i * 1.7) % s.buffer.duration);
          g.gain.setTargetAtTime(volume, ctx.currentTime, .35);
          running[i] = { s, g };
        } else if (!on && running[i]) { this.end(i); }
      });
      cues.forEach(([name, at, volume]) => {
        if (before < at && t >= at) {
          const s = ctx.createBufferSource(), g = ctx.createGain();
          s.buffer = buffer(name, (sr) => cue(name, sr)); g.gain.value = volume;
          // no two steps sound quite the same
          s.playbackRate.value = .92 + ((at * 7.3) % 1) * .16;
          s.connect(g).connect(out); s.start();
        }
      });
    },
    end(i) { const { s, g } = running[i]; g.gain.setTargetAtTime(0, ctx.currentTime, .2); s.stop(ctx.currentTime + 1.2); running[i] = null; },
    stop() { running.forEach((x, i) => { if (x) this.end(i); }); }
  };
}
