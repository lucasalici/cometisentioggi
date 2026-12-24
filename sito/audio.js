/* Suono: tutto sintetizzato nel browser, nessun file audio e nessuna melodia di canzoni esistenti.
   Chitarra = corda pizzicata (Karplus-Strong), con un tappeto morbido e il fruscio della matita. */
(() => {
  "use strict";
  let ac, master, room, song, pencil, on = true;
  try { on = localStorage.getItem("suono") !== "no"; } catch (e) {}
  const cache = new Map();

  // accordi (note MIDI) e passo in secondi per ogni sentimento
  const MOODS = {
    romantica:     { step: 0.27, chords: [[48, 55, 64, 67, 71, 76], [45, 52, 60, 64, 67, 72], [41, 53, 57, 64, 69, 72], [43, 50, 59, 62, 67, 74]] },
    esistenziale:  { step: 0.36, chords: [[45, 52, 57, 60, 64, 71], [41, 48, 57, 60, 65, 72], [50, 57, 62, 65, 69, 77], [40, 52, 56, 59, 64, 71]] },
    poetica:       { step: 0.31, chords: [[50, 57, 64, 65, 69, 76], [43, 55, 59, 62, 69, 74], [48, 55, 62, 64, 71, 76], [45, 52, 59, 60, 64, 71]] },
    motivazionale: { step: 0.2,  chords: [[43, 50, 59, 62, 67, 74], [50, 57, 62, 66, 69, 78], [40, 52, 59, 64, 67, 76], [48, 55, 64, 67, 72, 76]] },
  };
  const PATTERNS = [[0, 2, 3, 4, 5, 4, 3, 2], [0, 3, 2, 4, 1, 3, 5, 4], [0, 4, 3, 5, 2, 4, 3, 1], [0, 2, 4, 5, 3, 4, 2, 3]];
  let mood = MOODS.poetica, shift = 0;

  /* iPhone con la levetta su muto: Safari zittisce il suono sintetizzato, ma non la musica.
     1) dichiariamo la pagina come riproduttore (iOS recenti);
     2) teniamo in riproduzione una traccia di silenzio, che vale anche per i precedenti. */
  let silence, musicOn = Promise.resolve();
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function likeMusic(active) {
    try { if (navigator.audioSession) navigator.audioSession.type = active ? "playback" : "auto"; } catch (e) {}
    if (!active) { if (silence) silence.pause(); return; }
    if (!silence) return;
    if (silence.paused) { const p = silence.play(); if (p) { musicOn = p.catch(() => {}); } }
  }
  function makeSilence() {
      const n = 44100, v = new DataView(new ArrayBuffer(44 + n)); // mezzo secondo di silenzio, WAV 16 bit
      const w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 44100, true); v.setUint32(28, 88200, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n, true);
      silence = document.createElement("audio");
      silence.src = URL.createObjectURL(new Blob([v.buffer], { type: "audio/wav" }));
      silence.loop = true;
      silence.setAttribute("playsinline", "");
      silence.preload = "auto";
      silence.disableRemotePlayback = true;
  }

  function start() {
    if (on) likeMusic(true);
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ac = new AC();
      ac.addEventListener?.("statechange", flush);
      const comp = ac.createDynamicsCompressor();
      master = ac.createGain();
      master.gain.value = on ? 0.9 : 0;
      master.connect(comp).connect(ac.destination);
      // riverbero di una stanza immaginaria
      const len = ac.sampleRate * 2.4, ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      const conv = ac.createConvolver(), wet = ac.createGain();
      conv.buffer = ir; wet.gain.value = 0.28;
      room = ac.createGain();
      room.connect(master); room.connect(conv); conv.connect(wet).connect(master);
    }
    if (ac.state !== "running") ac.resume().catch(() => {});
    return true;
  }

  function string(midi) {
    if (cache.has(midi)) return cache.get(midi);
    const sr = ac.sampleRate, hz = 440 * Math.pow(2, (midi - 69) / 12), N = Math.round(sr / hz - 0.5);
    const len = Math.floor(sr * 2.8), buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
    let prev = 0;
    for (let i = 0; i < N; i++) { prev = prev * 0.55 + (Math.random() * 2 - 1) * 0.45; d[i] = prev; }
    const damp = midi > 66 ? 0.994 : 0.9965;
    for (let i = N; i < len; i++) d[i] = damp * 0.5 * (d[i - N] + d[i - N + (i > N ? -1 : 0)] || 0);
    let peak = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
    for (let i = 0; i < len; i++) d[i] *= (0.8 / peak) * Math.min(1, (len - i) / (sr * 0.4));
    const out = { buf, rate: (hz * (N + 0.5)) / sr }; // corregge l'intonazione al centesimo
    cache.set(midi, out);
    return out;
  }

  function pluck(midi, when = 0, vel = 0.5, pan = 0, out = room) {
    const s = ac.createBufferSource(), g = ac.createGain();
    const k = string(midi);
    s.buffer = k.buf; s.playbackRate.value = k.rate;
    g.gain.value = vel;
    s.connect(g);
    if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(out); }
    else g.connect(out);
    s.start(Math.max(ac.currentTime, when));
    return s;
  }

  function stop(fade = 0.5) {
    if (!song) return;
    const { bus, src } = song, t = ac.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setTargetAtTime(0, t, fade / 3);
    src.forEach((s) => { try { s.stop(t + fade * 2); } catch (e) {} });
    song = null;
  }

  // una piccola improvvisazione diversa per ogni citazione
  function play(tema, id) {
    if (!start()) return;
    stop();
    mood = MOODS[tema] || MOODS.poetica;
    shift = [0, 2, -2, 3, -3, 5][id % 6];
    const bus = ac.createGain(), src = [], t0 = ac.currentTime + 0.35, st = mood.step;
    bus.connect(room);
    const from = id % 4, pat = PATTERNS[(id >> 2) % 4];
    for (let bar = 0; bar < 8; bar++) {
      const ch = mood.chords[(from + bar) % 4], tb = t0 + bar * 8 * st;
      pat.forEach((n, i) => {
        if (i && (id * 7 + bar * 5 + i * 3) % 11 === 0) return; // respiri
        src.push(pluck(ch[n] + shift, tb + i * st + Math.random() * 0.018, i ? 0.26 + Math.random() * 0.12 : 0.5, (n - 2.5) * 0.16, bus));
      });
      [ch[1], ch[3]].forEach((m, k) => {
        const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
        o.type = "triangle"; o.frequency.value = 440 * Math.pow(2, (m + shift - 69) / 12); o.detune.value = k ? 5 : -5;
        f.type = "lowpass"; f.frequency.value = 700;
        g.gain.setValueAtTime(0, tb); g.gain.linearRampToValueAtTime(0.045, tb + st * 3); g.gain.linearRampToValueAtTime(0, tb + st * 9.5);
        o.connect(f).connect(g).connect(bus); o.start(tb); o.stop(tb + st * 10); src.push(o);
      });
    }
    const last = mood.chords[from], te = t0 + 64 * st;
    last.forEach((n, i) => src.push(pluck(n + shift, te + i * 0.07, 0.36, (i - 2.5) * 0.16, bus)));
    song = { bus, src };
  }

  // tocco: x e y da 0 a 1 scelgono la nota, sempre dentro l'accordo
  function touch(x, y = 0.5) {
    if (!start()) return;
    const notes = mood.chords.flat().filter((n) => n > 54).sort((a, b) => a - b).filter((n, i, a) => n !== a[i - 1]);
    const n = notes[Math.max(0, Math.min(notes.length - 1, Math.floor(x * notes.length)))];
    pluck(n + shift + (y < 0.35 ? 12 : 0), 0, 0.42, x * 1.4 - 0.7);
  }
  const OPEN = [40, 45, 50, 55, 59, 64];
  const ring = (i, when = 0) => pluck(OPEN[i], when, 0.6, (i - 2.5) * 0.2);
  /* Sui telefoni l'audio si sblocca solo quando il dito si alza: le corde toccate
     prima restano in attesa e suonano appena il permesso arriva. */
  let waiting = [];
  function openString(i) {
    if (ac && ac.state === "running") ring(i);
    else waiting.push({ i, t: performance.now() });
  }
  function strum() { for (let i = 0; i < 6; i++) if (ac && ac.state === "running") ring(i, ac.currentTime + i * 0.045); else openString(i); }
  function flush() {
    if (!ac || ac.state !== "running" || !waiting.length) return;
    const notes = waiting.filter((n) => performance.now() - n.t < 4000).slice(-8);
    waiting = [];
    // aspetta che iPhone ci tratti come musica, altrimenti il muto taglia le prime note
    Promise.race([musicOn, new Promise((r) => setTimeout(r, 400))]).then(() => notes.forEach((n, k) => ring(n.i, ac.currentTime + 0.02 + k * 0.045)));
  }
  if (iOS) makeSilence();
  // ogni gesto valido (ri)attiva l'audio, anche dopo una telefonata o un'altra app
  const unlock = () => { if (on && (!ac || ac.state !== "running" || (silence && silence.paused))) start(); };
  for (const t of ["touchend", "click", "keydown", "mousedown"]) document.addEventListener(t, unlock, { capture: true, passive: true });

  function draw(active) {
    if (!ac) return;
    if (active && !pencil) {
      const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (0.55 + 0.45 * Math.sin((i / ac.sampleRate) * 6.283 * 5.5));
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = b; s.loop = true; f.type = "bandpass"; f.frequency.value = 3800; f.Q.value = 0.8;
      g.gain.value = 0; g.gain.setTargetAtTime(0.022, ac.currentTime, 0.2);
      s.connect(f).connect(g).connect(master); s.start();
      pencil = { s, g };
    } else if (!active && pencil) {
      pencil.g.gain.setTargetAtTime(0, ac.currentTime, 0.12);
      pencil.s.stop(ac.currentTime + 0.8);
      pencil = null;
    }
  }

  function toggle() {
    on = !on;
    try { localStorage.setItem("suono", on ? "si" : "no"); } catch (e) {}
    if (!on) likeMusic(false);
    if (start()) master.gain.setTargetAtTime(on ? 0.9 : 0, ac.currentTime, 0.06);
    return on;
  }
  document.addEventListener("visibilitychange", () => {
    if (!ac) return;
    if (document.hidden) { ac.suspend(); if (silence) silence.pause(); }
    else { if (on) likeMusic(true); ac.resume().catch(() => {}); }
  });

  window.Suono = { start, play, stop, touch, openString, strum, draw, toggle, get on() { return on; } };
})();
