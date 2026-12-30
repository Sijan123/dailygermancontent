/*
 * Plays a live scene: the picture is drawn in the page while the recorded
 * voices run, so there is no video file to render, ship or download.
 *
 * One clock drives everything. While a line is being spoken the clock follows
 * the audio element, so mouths and words cannot drift from the voice; in the
 * gaps between lines it runs on its own.
 */

import { buildTimeline, mouthAt } from "./timeline.js";
import { effects } from "./sounds.js";

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const SPEEDS = [1, 0.85, 0.7];
const icon = (d) => '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg>';
const ICON = {
  play: icon("M7 4.5v15l12.5-7.5z"), pause: icon("M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"),
  prev: icon("M6 5h2.6v14H6zM20 5v14L9.5 12z"), next: icon("M15.4 5H18v14h-2.6zM4 5l10.5 7L4 19z"),
  again: icon("M12 5V1.5L6.8 6.4 12 11.2V7.6a5.2 5.2 0 1 1-5.2 5.2H4.2A7.8 7.8 0 1 0 12 5z"),
  full: icon("M4 4h6v2.4H6.4V10H4zM14 4h6v6h-2.4V6.4H14zM4 14h2.4v3.6H10V20H4zM17.6 14H20v6h-6v-2.4h3.6z")
};
const clock = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

/** Blinks, breath and the small movements of someone talking. */
function lifeOf(segments, calm) {
  const phase = { Lena: 0.4, Jonas: 2.1 };
  return function life(who, tracks, t) {
    const p = {};
    Object.keys(tracks).forEach((key) => { p[key] = tracks[key](t); });
    const ph = phase[who] == null ? who.length * .7 : phase[who];
    const said = segments.find((s) => s.who === who && t >= s.start - .1 && t <= s.end + .1);
    p.mouth = mouthAt(said, t);
    const beat = Math.floor((t + ph) / 3.1);
    const blinkAt = beat * 3.1 - ph + (Math.abs(Math.sin(beat * 91.7 + ph)) * 2.6);
    const blink = Math.max(0, 1 - Math.abs(t - blinkAt - .09) / .09);
    p.eyes *= 1 - blink * .96;
    if (!calm) {
      p.y += Math.sin(t * 1.5 + ph) * 1.4;
      if (said) p.tilt += Math.sin(t * 3.3 + ph) * 1.5 + Math.sin(t * 5.7) * .9;
      else p.tilt += Math.sin(t * .9 + ph) * .8;
    }
    return p;
  };
}

/** A word, pinned to the thing it names. */
function label(l, age, zoom, lasts) {
  const p = Math.min(1, age / .22, (lasts - age) / .2);
  const w = l.text.length * 15 + 40, s = (0.8 + 0.2 * p) * (1.15 / Math.sqrt(zoom));
  const y = l.up ? -34 : 34;
  return '<g transform="translate(' + l.x + "," + l.y + ") scale(" + s.toFixed(3) + ')" opacity="' + Math.max(0, p).toFixed(2) + '">' +
    '<path d="M-11,' + (l.up ? -12 : 12) + 'L0,0L11,' + (l.up ? -12 : 12) + 'Z" fill="#d9711c"/>' +
    '<rect x="' + (-w / 2) + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="12" fill="#fff" stroke="#d9711c" stroke-width="4"/>' +
    '<text y="' + (y + 9) + '" font-size="26" font-weight="600" text-anchor="middle" fill="#1f2a3c" font-family="IBM Plex Sans,sans-serif">' + escapeHtml(l.text) + '</text></g>';
}

/** A scene's sound effects, the train rumble and the two notes before an announcement, made on the spot. */
function soundscape(kind, wanted) {
  const extra = wanted ? effects(wanted) : null;
  let ctx = null, bed = null, out = null;
  let on = true;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  return {
    start() {
      if (!Ctx || (!kind && !extra)) return;
      if (!ctx) {
        ctx = new Ctx();
        out = ctx.createGain();
        out.gain.value = on ? 1 : 0;
        out.connect(ctx.destination);
        if (extra) extra.attach(ctx, out);
      }
      if (kind === "train" && !bed) {
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource(), low = ctx.createBiquadFilter();
        noise.buffer = buffer; noise.loop = true;
        low.type = "lowpass"; low.frequency.value = 210;
        bed = ctx.createGain(); bed.gain.value = 0;
        noise.connect(low).connect(bed).connect(out);
        noise.start();
      }
      ctx.resume();
      if (bed) bed.gain.setTargetAtTime(0.11, ctx.currentTime, .4);
    },
    tick(before, t) { if (extra) extra.tick(before, t); },
    stop() { if (extra && ctx) extra.stop(); if (bed) bed.gain.setTargetAtTime(0, ctx.currentTime, .12); },
    chime() {
      if (!ctx) return;
      [[659.3, 0], [523.3, .42]].forEach(([hz, wait]) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + wait;
        o.frequency.value = hz;
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(.13, at + .02);
        g.gain.exponentialRampToValueAtTime(.0008, at + 1.1);
        o.connect(g).connect(out); o.start(at); o.stop(at + 1.2);
      });
    },
    sound(value) { on = value; if (out) out.gain.value = on ? 1 : 0; },
    close() { if (ctx) ctx.close(); ctx = null; bed = null; }
  };
}

// Two scenes can share a page: only one plays, and the keys belong to the last one used.
let current = null;

/**
 * Put a scene into `root`. Returns { pause, setSound, destroy }.
 * `story` is a day's story.json; `scene` and `timings` are its scene.js and timings.js.
 */
export function mountLive(root, conversation, scene, timings, soundOn = true) {
  const T = buildTimeline(conversation, timings, scene);
  /* A longer story comes in parts: { from: line, de, en }. Each opens with its title,
     shown in the silence before its first line. */
  const parts = (conversation.parts || []).map((p) => {
    const i = T.segments.findIndex((s) => s.n === p.from), start = T.segments[i].start, before = i ? T.segments[i - 1].end : 0;
    return Object.assign({ start: Math.max(before + (i ? .25 : .05), start - 2.4), until: start - .2 }, p);
  });
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.innerHTML =
    '<div class="live" tabindex="-1">' +
      '<div class="live-stage"><svg viewBox="0 0 1280 720" role="img" aria-label="' + escapeHtml(conversation.title) + '">' + scene.draw() + '</svg>' +
        (parts.length ? '<div class="live-part" data-r="part" aria-hidden="true"></div>' : "") +
        '<button type="button" class="live-big" data-a="play" aria-label="Szene abspielen">' + ICON.play + '</button></div>' +
      '<div class="live-caption" data-r="caption"></div>' +
      '<div class="live-seek"><div class="live-marks" aria-hidden="true">' +
        T.segments.map((s) => '<i data-who="' + s.who + '" style="left:' + (s.start / T.duration * 100).toFixed(2) + '%;width:' + ((s.end - s.start) / T.duration * 100).toFixed(2) + '%"></i>').join("") +
        parts.slice(1).map((p) => '<u style="left:' + (p.start / T.duration * 100).toFixed(2) + '%"></u>').join("") +
        '<b data-r="done"></b></div>' +
        '<input type="range" data-r="seek" min="0" max="' + T.duration.toFixed(2) + '" step="0.05" value="0" aria-label="Position"></div>' +
      '<div class="live-bar">' +
        '<button type="button" data-a="prev" title="Satz zurück" aria-label="Satz zurück">' + ICON.prev + '</button>' +
        '<button type="button" class="live-play" data-a="play" data-r="play"></button>' +
        '<button type="button" data-a="next" title="Satz vor" aria-label="Satz vor">' + ICON.next + '</button>' +
        '<button type="button" data-a="again" title="Satz noch einmal" aria-label="Satz noch einmal">' + ICON.again + '</button>' +
        '<span class="live-time" data-r="time"></span>' +
        '<button type="button" class="live-speed" data-a="speed" data-r="speed" title="Tempo" aria-label="Tempo ändern"></button>' +
        '<button type="button" data-a="full" title="Vollbild" aria-label="Vollbild">' + ICON.full + '</button>' +
      '</div>' +
      (parts.length ? '<div class="live-parts">' + parts.map((p, i) => '<button type="button" data-a="part" data-i="' + i + '"><small>Teil ' + (i + 1) + '</small>' + escapeHtml(p.de) + '</button>').join("") + '</div>' : "") +
    '</div>';

  const box = root.firstElementChild;
  const r = {};
  box.querySelectorAll("[data-r]").forEach((e) => { r[e.dataset.r] = e; });
  const render = scene.stage(box.querySelector("svg"), T, { calm, life: lifeOf(T.segments, calm), label });
  const sounds = soundscape(scene.ambience, scene.sounds ? scene.sounds(T) : null);
  const chimes = scene.extras.filter((x) => x.chime).map((x, i) => T.extra(i).start - x.chime);

  /* One element for every line: phones only let an element play by itself once a
     tap has started it, so a second one would be silent. */
  const voice = new Audio();
  voice.preload = "auto";
  voice.preservesPitch = true;
  voice.muted = !soundOn;
  sounds.sound(soundOn);

  let t = 0, playing = false, frame = 0, last = 0, speed = 0, spoken = null, shown = null, gone = false;
  const blobs = new Map();

  // Fetched up front so that one line follows another without a pause for the network.
  T.segments.forEach((s) => {
    fetch(s.src).then((res) => (res.ok ? res.blob() : null)).then((blob) => {
      if (blob && !gone) blobs.set(s, URL.createObjectURL(blob));
    }).catch(() => { /* played from its address instead */ });
  });

  const segmentAt = (time) => T.segments.find((s) => time >= s.start && time < s.end + .3) || null;
  const lineBefore = (time) => {
    let hit = T.segments[0];
    T.segments.forEach((s) => { if (s.start <= time + .02) hit = s; });
    return hit;
  };

  function speak(segment, offset) {
    spoken = segment;
    voice.src = blobs.get(segment) || segment.src;
    voice.playbackRate = voice.defaultPlaybackRate = SPEEDS[speed];
    if (offset > .03) voice.currentTime = offset;
    voice.play().catch((error) => {
      // a newer line taking the element over is normal; being refused is not
      if (error.name !== "AbortError") pause();
    });
  }

  function caption(ended) {
    if (ended) {
      if (shown === "end") return;
      shown = "end";
      r.caption.innerHTML = '<div class="live-words"><strong>Wortschatz</strong>' + scene.words.map(([de, en]) =>
        '<span><b>' + escapeHtml(de) + '</b><i class="gloss">' + escapeHtml(en) + '</i></span>').join("") + '</div>';
      return;
    }
    const s = lineBefore(t);
    if (shown !== s) {
      shown = s;
      r.caption.innerHTML =
        '<div class="live-who" data-who="' + s.who + '">' + s.who + '</div>' +
        '<p class="live-de" lang="de">' + s.words.map((w) => '<span>' + escapeHtml(w.text) + '</span>').join(" ") + '</p>' +
        '<p class="live-en gloss">' + escapeHtml(s.en) + '</p>';
    }
    const spans = r.caption.querySelectorAll(".live-de span");
    s.words.forEach((w, i) => {
      const state = t < w.start ? "" : t < w.end ? "now" : "said";
      if (spans[i].className !== state) spans[i].className = state;
    });
  }

  function chapter() {
    if (!parts.length) return;
    const now = parts.reduce((hit, p, i) => (t >= p.start - .02 ? i : hit), 0), p = parts[now];
    const seen = t < .05 ? 0 : Math.max(0, Math.min(1, (t - p.start) / .3, (p.until - t) / .35));
    r.part.style.opacity = seen.toFixed(2);
    if (r.part.dataset.now !== String(now)) {
      r.part.dataset.now = now;
      r.part.innerHTML = '<div><small>Teil ' + (now + 1) + '</small><strong>' + escapeHtml(p.de) + '</strong><span class="gloss">' + escapeHtml(p.en) + '</span></div>';
      box.querySelectorAll('[data-a="part"]').forEach((b, i) => { if (i === now) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    }
  }

  function paint() {
    render(t);
    chapter();
    caption(t >= T.duration - .01);
    box.dataset.fresh = String(t < .05 || t >= T.duration - .01);
    r.done.style.width = (t / T.duration * 100).toFixed(2) + "%";
    r.seek.value = t;
    r.seek.setAttribute("aria-valuetext", clock(t));
    const time = clock(t) + " / " + clock(T.duration);
    if (r.time.textContent !== time) r.time.textContent = time;
  }

  function buttons() {
    box.dataset.playing = String(playing);
    r.play.innerHTML = playing ? ICON.pause : ICON.play;
    r.play.setAttribute("aria-label", playing ? "Pause" : "Abspielen");
    r.speed.textContent = String(SPEEDS[speed]).replace(".", ",") + "×";
  }

  function tick(now) {
    if (!playing) return;
    const before = t;
    // the first frame can be stamped a little before the click: never go back past 0
    const step = Math.max(0, Math.min(.1, (now - last) / 1000)) * SPEEDS[speed];
    last = now;

    const active = spoken && !voice.ended && t < spoken.end + .3 ? spoken : null;
    if (active) {
      // the voice leads; between its own updates the clock carries on smoothly
      const heard = active.start + voice.currentTime;
      if (voice.readyState < 3 || voice.paused) { /* still loading: hold */ }
      else if (Math.abs(heard - t) > .2) t = heard;
      else t += step + (heard - t) * .12;
    } else {
      t += step;
    }

    const due = T.segments.find((s) => s !== spoken && t >= s.start && before < s.start);
    if (due) { t = due.start; speak(due, 0); }
    sounds.tick(before, t);
    if (chimes.some((c) => before < c && t >= c)) sounds.chime();

    if (t >= T.duration) { t = T.duration; paint(); pause(); return; }
    paint();
    frame = requestAnimationFrame(tick);
  }

  function play() {
    if (playing) return;
    if (current && current !== pause) current();
    current = pause;
    if (t >= T.duration - .01) t = 0;
    playing = true;
    last = performance.now();
    sounds.start();
    const s = segmentAt(t);
    if (s) speak(s, t - s.start);
    else {
      /* Pressed in a silence. Start and stop the first line inside the tap, so
         that a phone will let it play when its moment comes. */
      spoken = null;
      const next = T.segments.find((x) => x.start > t);
      if (next && !voice.src) {
        voice.src = next.src;
        const wasMuted = voice.muted;
        voice.muted = true;
        voice.play().then(() => { if (!spoken) voice.pause(); }).catch(() => {}).then(() => { voice.muted = wasMuted; });
      }
    }
    buttons();
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(frame);
    voice.pause();
    sounds.stop();
    buttons();
  }

  function seek(to) {
    t = Math.max(0, Math.min(T.duration, to));
    voice.pause();
    spoken = null;
    if (playing) {
      last = performance.now();
      const s = segmentAt(t);
      if (s) speak(s, t - s.start);
    }
    paint();
  }

  function jump(by) {
    const i = T.segments.indexOf(lineBefore(t));
    // back goes to the start of this line first, as on any player
    const to = by < 0 && t - T.segments[i].start > 1.2 ? i : i + by;
    seek(T.segments[Math.max(0, Math.min(T.segments.length - 1, to))].start);
  }

  const actions = {
    play: () => (playing ? pause() : play()),
    prev: () => jump(-1),
    next: () => jump(1),
    again: () => { seek(lineBefore(t).start); play(); },
    part: (b) => { seek(parts[Number(b.dataset.i)].start); play(); },
    speed: () => { speed = (speed + 1) % SPEEDS.length; voice.playbackRate = voice.defaultPlaybackRate = SPEEDS[speed]; buttons(); },
    full: () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (box.requestFullscreen) box.requestFullscreen();
    }
  };
  box.addEventListener("click", (event) => {
    const b = event.target.closest("[data-a]");
    if (b) actions[b.dataset.a](b);
    else if (event.target.closest(".live-stage")) actions.play();
  });
  r.seek.addEventListener("input", () => seek(Number(r.seek.value)));
  if (!box.requestFullscreen) box.querySelector('[data-a="full"]').hidden = true;

  if (!current) current = pause;
  function keys(event) {
    if (current !== pause) return;
    if (!box.offsetParent && document.fullscreenElement !== box) return;
    if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(event.target.tagName)) return;
    const action = { " ": "play", ArrowLeft: "prev", ArrowRight: "next", r: "again" }[event.key];
    if (!action || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    actions[action]();
  }
  document.addEventListener("keydown", keys);

  buttons();
  paint();

  return {
    duration: T.duration, lines: conversation.lines.length, pause,
    setSound(value) { voice.muted = !value; sounds.sound(value); },
    destroy() {
      gone = true;
      pause();
      document.removeEventListener("keydown", keys);
      voice.removeAttribute("src");
      sounds.close();
      blobs.forEach((url) => URL.revokeObjectURL(url));
      root.innerHTML = "";
    }
  };
}
