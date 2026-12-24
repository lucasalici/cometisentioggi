(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const W = 1080, H = 1350;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (t) => Math.max(0, Math.min(1, t));
  const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const layer = () => Object.assign(document.createElement("canvas"), { width: W, height: H });

  // ---------- colori piatti per sentimento: fondo, disco, pelle, capelli, abito, inchiostro ----------
  const PAL = {
    romantica: ["F78FB3 FFD166 FFE8DC E94F64 FF8A5C 2A0F2B", "FF7A6B FFC2D4 FFEBD6 C9A0F5 FFCB47 2D0E22", "8E1B4B D63A66 B52C5C 5A1038 C24E22 FFF0DF", "FFB3C7 FF6F61 FFF0E2 B88CF0 FFD84D 2B0F33"],
    esistenziale: ["2A3AA0 6A4FD0 4757BE 18206B 9A3F9E FFF1D6", "A9C1FF FFF0A8 F4F1FF 6C8BF0 FF9E80 141437", "5A2A86 C23B7C 7B46AE 34145A 2F62B8 FFF1E0", "0F5E70 C9521E 1D7D8C 083A49 A03C60 FFF3DC"],
    poetica: ["7FD6C2 FFE27A FFF3DF 3FA796 FF9AA2 10302E", "C7B5FF FFB38A FFF1E6 8D79E6 8FE0C0 221545", "0E6B5C C46A14 1C8475 083E3A B83F66 FFF3DC", "B8E07A FF8FB1 FFF6DD 5BB36A 5CC8E8 14301C"],
    motivazionale: ["FFC531 FF7A4D FFF0D9 F2913D 4CC9D9 2A1607", "FF8A3D FFE066 FFEEDC F0604F F78FC0 2D0E22", "5CCBEE FFD93D FFF4E0 FF8552 FF7F9C 0D2436", "FFD84D 6FD3B5 FFF5E3 FF7D5C 8FA8FF 231A3A"],
  };
  const palette = (tema, n) => {
    const [bg, disc, skin, hair, cloth, ink] = (PAL[tema] || PAL.poetica)[n % 4].split(" ").map((c) => "#" + c);
    return { bg, disc, skin, hair, cloth, ink, shade: ink.startsWith("#FF") ? hair : ink };
  };

  // ---------- il paesaggio dietro al volto lo scelgono le parole ----------
  const WORDS = [
    ["mare", /\b(mare|mari|ond[ae]|nav[ei]|acqua|barc|fiume|spiaggi)/],
    ["luna", /\b(luna|notte|notti|buio|sera)\b/],
    ["pioggia", /\b(piogg|piov|lacrim|piang|neve)/],
    ["stelle", /\b(stell|cielo|cieli|universo|infinit)/],
    ["sole", /\b(sole|luce|mattin|giorno|estate|alba)\b/],
    ["vento", /\b(vento|volar|volo|vola|ali|libert|strad|viagg)/],
    ["fiori", /\b(fior|ros[ae]\b|amor|cuore|primavera|giardin|bac[io])/],
  ];
  const DEFAULTS = { romantica: ["fiori", "luna", "mare"], esistenziale: ["stelle", "pioggia", "vento"], poetica: ["mare", "vento", "stelle"], motivazionale: ["sole", "vento", "fiori"] };
  const motifFor = (q) => {
    const t = (q.canzone + " " + q.citazione).toLowerCase();
    return (WORDS.find(([, re]) => re.test(t)) || [(DEFAULTS[q.temi[0]] || DEFAULTS.poetica)[q.id % 3]])[0];
  };

  const FONTS = [
    ["Playfair Display", "italic 700", 1], ["Playfair Display", "600", 1], ["Cormorant Garamond", "600", 1.14], ["Cormorant Garamond", "italic 600", 1.14],
    ["EB Garamond", "500", 1.08], ["Lora", "italic 500", 1], ["Libre Baskerville", "400", 0.88], ["DM Serif Display", "400", 1.04],
    ["Fraunces", "600", 0.98], ["Bitter", "500", 0.94], ["Source Serif 4", "italic 600", 1.02], ["Poppins", "500", 0.9],
    ["Montserrat", "600", 0.88], ["Work Sans", "500", 0.94], ["Space Grotesk", "500", 0.94], ["Merriweather", "700", 0.86], ["Young Serif", "400", 0.96],
  ];

  const ctx = $("stage").getContext("2d");
  let quotes = [], now = null, past = [], busy = false, seen = new Set(), recent = [], lastFont = -1;
  const ready = fetch("data/quotes.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => (quotes = d));
  ready.catch(() => {});
  let downloads = null;
  if (window.claude?.use) window.claude.use("downloads").then((d) => (downloads = d)).catch(() => {});

  // ---------- la risposta alla domanda: quattro voglie, una per sentimento ----------
  const MOODS = { romantica: "amare", esistenziale: "pensare", poetica: "sognare", motivazionale: "ripartire" };
  const SITE = "lucasalici.github.io/cometisentioggi";
  let mood = null;
  const answered = new Set();

  // la citazione di oggi: la stessa per tutti fino a mezzanotte, una per ogni voglia
  // si alternano: una donna, un uomo. Anche nelle citazioni del giorno
  const she = (q) => Portraits.woman(q.autore);
  const MOOD_KEYS = Object.keys(MOODS);
  let lastShe = null;
  function daily(m) {
    const d = new Date(), key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}-${m}`;
    let h = 2166136261;
    for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    const woman = (day + MOOD_KEYS.indexOf(m)) % 2 === 0; // ogni giorno due voglie su quattro
    const pool = quotes.filter((q) => q.temi[0] === m && she(q) === woman);
    return pool[(h >>> 0) % pool.length];
  }
  function pick(m) {
    const woman = lastShe === null ? Math.random() < 0.5 : !lastShe;
    const all = quotes.filter((q) => q.temi.includes(m) && she(q) === woman);
    const far = (q) => !recent.includes(q.autore);
    let pool = all.filter((q) => !seen.has(q.id) && far(q));
    if (!pool.length) pool = all.filter((q) => !seen.has(q.id) && q.autore !== recent[1]);
    if (!pool.length) {
      all.forEach((q) => seen.delete(q.id));
      pool = all.filter(far);
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function wrap(text, max) {
    const verses = text.split("/").map((s) => s.trim()).filter(Boolean);
    return verses.flatMap((v) => balance(v, max));
  }
  // stringe la colonna finché il numero di righe non cambia: niente parole sole a capo
  function balance(verse, max) {
    const n = breakLines(verse, max).length;
    let w = max;
    while (n > 1 && w > 200 && breakLines(verse, w - 20).length === n) w -= 20;
    return breakLines(verse, w);
  }
  function breakLines(verse, max) {
    const out = [];
    {
      let line = "";
      for (const w of verse.split(/\s+/)) {
        const t = line ? line + " " + w : w;
        if (line && ctx.measureText(t).width > max) { out.push(line); line = w; } else line = t;
      }
      out.push(line);
    }
    return out;
  }

  async function prepare(q, m) {
    let f;
    do f = Math.floor(Math.random() * FONTS.length); while (f === lastFont);
    lastFont = f;
    const [family, style, scale] = FONTS[f];
    const font = (px) => `${style} ${px}px "${family}", Georgia, serif`;
    await Promise.race([
      Promise.all([font(80), '700 34px "Figtree"', '500 30px "Figtree"'].map((s) => document.fonts.load(s))).catch(() => {}),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
    let px = Math.round(92 * scale), lines;
    for (; ; px -= 3) {
      ctx.font = font(px);
      lines = wrap(q.citazione, 912);
      if ((lines.length * px * 1.17 <= 372 && lines.every((l) => ctx.measureText(l).width <= 912)) || px < 34) break;
    }
    const pal = palette(m, Math.floor(Math.random() * 4));
    return { q, mood: m, pal, font: font(px), px, lines, art: Portraits.build(q.autore, motifFor(q), q.autore + q.id), ink: layer(), p: 0 };
  }

  // ---------- disegno ----------
  const OX = 72, OY = 466, S = 0.9;
  let lean = { x: 0, y: 0 }, aim = { x: 0, y: 0 }, rings = [];

  function compose(c, s, k, shift = { x: 0, y: 0 }) {
    const { pal } = s;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.fillStyle = pal.bg;
    c.fillRect(0, 0, W, H);

    c.fillStyle = pal.disc;
    c.beginPath();
    c.arc(OX + 520 * S - shift.x * 14, OY + 480 * S - shift.y * 14, 400 * S * ease(k * 3.2), 0, 7);
    c.fill();

    // i colori sbocciano dal centro, un po' fuori registro come in una stampa d'arte
    const r = 1150 * ease((k - 0.12) / 0.6);
    if (r > 0) {
      c.save();
      c.beginPath(); c.arc(OX + 500 * S, OY + 480 * S, r, 0, 7); c.clip();
      c.beginPath(); c.rect(0, 506, W, H); c.clip();
      for (const f of s.art.fills) {
        const d = f.z < 1 ? -0.6 : f.z / 8;
        c.setTransform(S, 0, 0, S, OX + 9 + shift.x * 16 * d, OY + 7 + shift.y * 12 * d);
        c.globalAlpha = f.a;
        c.fillStyle = pal[f.c];
        c.fill(f.path);
      }
      c.restore();
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.drawImage(s.ink, 0, 0);

    // parole
    c.fillStyle = pal.ink;
    c.textAlign = "left";
    c.textBaseline = "alphabetic";
    c.font = s.font;
    const lh = s.px * 1.17;
    s.lines.forEach((l, i) => {
      const t = ease((k - i * 0.05) / 0.16);
      c.globalAlpha = t;
      c.fillText(l, 84, 70 + s.px * 0.86 + i * lh + (1 - t) * 34);
    });
    const t = ease((k - 0.9) / 0.1), y = 70 + s.lines.length * lh + 48;
    c.globalAlpha = t;
    let size = 34;
    do c.font = `700 ${size}px Figtree, sans-serif`; while (c.measureText(s.q.canzone).width > 912 && --size > 18);
    c.fillText(s.q.canzone, 84, y);
    c.font = "500 30px Figtree, sans-serif";
    c.fillText(s.q.autore + (s.q.anno ? ", " + s.q.anno : ""), 84, y + 40);
    // firma: chi vede l'immagine sa dove trovarne altre
    c.font = "500 24px Figtree, sans-serif";
    const sw = c.measureText(SITE).width + 40, sx0 = W - 30 - sw, sy0 = H - 78;
    c.fillStyle = pal.bg;
    c.beginPath();
    c.arc(sx0 + 24, sy0 + 24, 24, Math.PI / 2, Math.PI * 1.5);
    c.arc(sx0 + sw - 24, sy0 + 24, 24, Math.PI * 1.5, Math.PI / 2);
    c.fill();
    c.fillStyle = pal.ink;
    c.fillText(SITE, sx0 + 20, sy0 + 32);
    c.globalAlpha = 1;
  }

  function inkTo(s, p) {
    const c = s.ink.getContext("2d");
    c.save();
    c.beginPath(); c.rect(0, 506, W, H); c.clip();
    c.setTransform(S, 0, 0, S, OX, OY);
    Portraits.ink(c, s.art, p, s.pal.ink);
    c.restore();
  }

  let raf = 0;
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function frame(ts) {
    raf = 0;
    if (!now) return;
    if (now.p < 1) {
      now.t0 ??= ts;
      now.p = clamp((ts - now.t0) / (calm ? 1 : 6800));
      const p = clamp((now.p - 0.1) / 0.88);
      inkTo(now, p);
      Suono.draw(p > 0 && p < 1);
    }
    lean.x += (aim.x - lean.x) * 0.12;
    lean.y += (aim.y - lean.y) * 0.12;
    compose(ctx, now, now.p, lean);
    rings = rings.filter((r) => ts - r.t < 1100);
    for (const r of rings) {
      const u = (ts - r.t) / 1100;
      ctx.globalAlpha = 1 - u;
      ctx.strokeStyle = now.pal[r.c];
      ctx.lineWidth = 16 * (1 - u) + 1;
      for (const k of [1, 0.55]) { ctx.beginPath(); ctx.arc(r.x, r.y, Math.max(0.1, 20 + 170 * ease(u) * k), 0, 7); ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
    if (now.p < 1 || rings.length || Math.abs(aim.x - lean.x) + Math.abs(aim.y - lean.y) > 0.004) wake();
  }

  // ---------- passaggi ----------
  let hintLeft = 2;
  const finish = (s) => { if (s.p < 1) { s.p = 1; inkTo(s, 1); Suono.draw(false); wake(); } };

  async function show(item, from, back) {
    if (busy) return;
    busy = true;
    try {
      await ready;
      if (now && !back) past.push({ q: now.q, mood: now.mood, daily: now.daily });
      let it = item;
      if (!it) {
        it = answered.has(mood) ? { q: pick(mood), mood } : { q: daily(mood), mood, daily: true };
        answered.add(mood);
      }
      mood = it.mood;
      seen.add(it.q.id);
      lastShe = she(it.q);
      recent = [it.q.autore, ...recent.filter((a) => a !== it.q.autore)].slice(0, 10); // un autore non torna per almeno dieci citazioni
      const next = await prepare(it.q, it.mood);
      next.daily = it.daily;
      Suono.play(it.mood, it.q.id);
      const root = document.documentElement.style, page = next.pal.cloth;
      const x = from?.x ?? innerWidth / 2, y = from?.y ?? innerHeight / 2;
      const wipe = $("wipe");
      if (!calm && wipe.animate) {
        wipe.style.background = page;
        wipe.style.zIndex = document.body.className ? 1 : 0;
        const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        await wipe.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }],
          { duration: 520, easing: "cubic-bezier(.6,0,.3,1)", fill: "forwards" }).finished;
      }
      root.setProperty("--page", page);
      root.setProperty("--ink", next.pal.ink);
      root.setProperty("--pop", next.pal.disc);
      document.querySelector("#sound").style.color = next.pal.ink;
      document.querySelector("meta[name=theme-color]").content = page;
      document.body.className = "";
      $("play").hidden = false;
      wipe.getAnimations?.().forEach((a) => a.cancel());
      now = next; rings = []; aim = { x: 0, y: 0 };
      $("back").disabled = !past.length;
      $("live").textContent = `${next.q.citazione}. ${next.q.canzone}, ${next.q.autore}`;
      $("stage").setAttribute("aria-label", `Ritratto illustrato di ${next.q.autore}`);
      $("hint").textContent = next.daily ? `La citazione di oggi per chi ha voglia di ${MOODS[mood]}.`
        : hintLeft-- > 0 ? "Sfiora il ritratto per suonare. Scorri veloce per cambiare." : "";
      $("mood").textContent = "Voglia di " + MOODS[mood];
      $("listen").href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(next.q.autore + " " + next.q.canzone);
      $("note").textContent = next.q.nota;
      $("note").hidden = true;
      $("info").hidden = !next.q.nota;
      $("info").setAttribute("aria-expanded", false);
      if (!calm && from !== null) $("card").animate?.([{ transform: `translateX(${back ? -40 : 40}px) scale(.96)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.9,.3,1)" });
      wake();
    } catch (e) {
      console.error(e);
      $("home").querySelector("p").textContent = "Non riesco a caricare le citazioni. Controlla la connessione e ricarica.";
    }
    busy = false;
  }
  const goBack = (from) => { if (past.length && !busy) show(past.pop(), from, true); };
  const at = (e) => (e.clientX ? { x: e.clientX, y: e.clientY } : undefined);

  $("start").addEventListener("click", () => { Suono.start(); navigator.vibrate?.(18); strumAll(); Suono.strum(); document.body.classList.add("ask"); drawIcons(); $("moods").querySelector("button").focus({ preventScroll: true }); });
  for (const b of $("moods").querySelectorAll("button")) b.addEventListener("click", (e) => { Suono.start(); navigator.vibrate?.(12); mood = b.dataset.m; show(null, at(e)); });
  // le quattro icone si disegnano da sole quando arriva la domanda
  function drawIcons() {
    const all = [...$("moods").querySelectorAll("canvas")].map((c) => [c.getContext("2d"), c.parentNode.dataset.m]);
    const t0 = performance.now();
    const step = (ts) => {
      const p = calm ? 1 : clamp((ts - t0) / 1100);
      all.forEach(([c, m], i) => Portraits.icon(c, m, clamp(p * 1.3 - i * 0.1)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  // cambiare risposta: si torna alla chitarra
  $("mood").addEventListener("click", () => {
    if (busy) return;
    Suono.stop(); Suono.draw(false);
    now = null;
    const root = document.documentElement.style;
    for (const v of ["--page", "--ink", "--pop"]) root.removeProperty(v);
    $("sound").style.color = "";
    document.querySelector("meta[name=theme-color]").content = "#FF8A3D";
    $("play").hidden = true;
    document.body.className = "home ask";
    size();
    drawIcons();
  });
  // la nota sui versi, a richiesta
  $("info").addEventListener("pointerdown", (e) => e.stopPropagation());
  $("info").addEventListener("click", () => { const n = $("note"); n.hidden = !n.hidden; $("info").setAttribute("aria-expanded", !n.hidden); });
  $("next").addEventListener("click", (e) => { Suono.start(); show(null, at(e)); });
  $("back").addEventListener("click", (e) => { Suono.start(); goBack(at(e)); });
  addEventListener("keydown", (e) => {
    if (document.body.className) return;
    if (e.key === "ArrowRight") show(null);
    if (e.key === "ArrowLeft") goBack();
  });
  const soundBtn = $("sound");
  soundBtn.setAttribute("aria-pressed", Suono.on);
  soundBtn.addEventListener("click", () => soundBtn.setAttribute("aria-pressed", Suono.toggle()));

  // ---------- salva: cartella foto (condividi) su telefono e tablet, download altrove ----------
  $("save").addEventListener("click", async () => {
    if (!now) return;
    const s = now;
    finish(s);
    const c = layer();
    compose(c.getContext("2d"), s, 1);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    const slug = s.q.autore.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const filename = `come-ti-senti-oggi-${slug}-${s.q.id}.png`;
    const btn = $("save");
    const done = () => { btn.textContent = "Salvata"; setTimeout(() => (btn.textContent = "Salva"), 1800); };
    try {
      if (downloads) { await downloads.save({ filename, data: blob }); return done(); }
      const file = new File([blob], filename, { type: "image/png" });
      if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return done(); }
    } catch (e) {
      if (e.name === "AbortError" || downloads) return;
    }
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: filename });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    done();
  });

  // ---------- tocco sul ritratto: sfiora = suona, scorri veloce = cambia ----------
  const card = $("card");
  let g = null;
  const COL = ["disc", "cloth", "hair", "ink"];
  const note = (e) => {
    const b = card.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    Suono.touch(x, y);
    navigator.vibrate?.(6);
    rings.push({ x: x * W, y: y * H, t: performance.now(), c: COL[Math.floor(Math.random() * 4)] });
    if (rings.length > 14) rings.shift();
    wake();
  };
  card.addEventListener("pointerdown", (e) => {
    $("note").hidden = true;
    if (!e.isPrimary) return note(e); // più dita, più note
    try { card.setPointerCapture(e.pointerId); } catch (_) {}
    g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), lx: e.clientX, ly: e.clientY };
    note(e);
  });
  card.addEventListener("pointermove", (e) => {
    const b = card.getBoundingClientRect();
    if (g || e.pointerType === "mouse") { aim = { x: ((e.clientX - b.left) / b.width) * 2 - 1, y: ((e.clientY - b.top) / b.height) * 2 - 1 }; wake(); }
    if (!g || e.pointerId !== g.id) return;
    if (performance.now() - g.t > 160 && Math.hypot(e.clientX - g.lx, e.clientY - g.ly) > b.width / 9) { g.lx = e.clientX; g.ly = e.clientY; note(e); }
  });
  const end = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y, dt = performance.now() - g.t;
    g = null; aim = { x: 0, y: 0 }; wake();
    if (e.type === "pointerup" && now && now.p < 1 && dt < 320 && Math.hypot(dx, dy) < 14) return finish(now); // un tocco completa il disegno
    if (e.type === "pointerup" && dt < 380 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) dx < 0 ? show(null, at(e)) : goBack(at(e));
  };
  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", end);
  card.addEventListener("pointerleave", () => { if (!g) { aim = { x: 0, y: 0 }; wake(); } });

  // ---------- la chitarra iniziale ----------
  const sc = $("strings"), sx = sc.getContext("2d");
  const str = Array.from({ length: 6 }, () => ({ a: 0, t: 0 }));
  let vw, vh, sraf = 0;
  const strX = (i) => vw / 2 + (i - 2.5) * Math.min(vw * 0.125, vh * 0.1, 92);
  function size() {
    const d = Math.min(2, devicePixelRatio || 1);
    vw = sc.clientWidth; vh = sc.clientHeight; // misura reale, non quella della finestra: su iPhone la barra di Safari le fa divergere
    sc.width = vw * d; sc.height = vh * d;
    sx.setTransform(d, 0, 0, d, 0, 0);
    guitar(performance.now());
  }
  function guitar(ts) {
    sraf = 0;
    if (!document.body.className && ts) return;
    const btn = $("start"), cx = btn.offsetLeft, cy = btn.offsetTop, r = $("start").offsetWidth / 2, u = r / 100;
    sx.fillStyle = "#FF8A3D"; sx.fillRect(0, 0, vw, vh);
    // cassa, a campiture piatte
    const blob = (k, c) => {
      sx.fillStyle = c; sx.beginPath();
      sx.moveTo(cx, cy - 300 * u * k);
      for (const s of [1, -1]) {
        const p = s === 1 ? [[150, -300, 215, -190, 175, -75], [150, 0, 260, 70, 262, 215], [262, 380, 130, 430, 0, 430]] : [[-130, 430, -262, 380, -262, 215], [-260, 70, -150, 0, -175, -75], [-215, -190, -150, -300, 0, -300]];
        p.forEach((q) => sx.bezierCurveTo(...q.map((v, i) => (i % 2 ? cy + v * u * k : cx + v * u * k))));
      }
      sx.fill();
    };
    blob(1.12, "#E9446A"); blob(1, "#FFB52E");
    [[1.42, "#F78FC0"], [1.31, "#FFE7C7"], [1.23, "#3FA796"], [1.12, "#E9446A"], [1.04, "#FFE7C7"]].forEach(([k, c]) => { sx.fillStyle = c; sx.beginPath(); sx.arc(cx, cy, r * k, 0, 7); sx.fill(); });
    // tasselli della rosetta
    sx.fillStyle = "#2D0E22";
    for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.283; sx.beginPath(); sx.arc(cx + Math.cos(a) * r * 1.27, cy + Math.sin(a) * r * 1.27, r * 0.017, 0, 7); sx.fill(); }
    // il foro fa parte del disegno: pallino e anelli non possono sfasarsi
    sx.fillStyle = "#2D0E22"; sx.beginPath(); sx.arc(cx, cy, r, 0, 7); sx.fill();
    // ponte
    const by = Math.max(cy + r * 1.56, Math.min(cy + 262 * u, vh - 150));
    sx.fillStyle = "#2D0E22"; sx.beginPath(); sx.roundRect ? sx.roundRect(cx - 128 * u, by, 256 * u, 34 * u, 14 * u) : sx.rect(cx - 128 * u, by, 256 * u, 34 * u); sx.fill();
    // corde
    let alive = false;
    str.forEach((s, i) => {
      const x = strX(i), dt = (ts - s.t) / 1000, amp = s.a * Math.exp(-dt * 2.6), w = 5 - i * 0.55;
      if (amp > 0.2) alive = true;
      sx.strokeStyle = "#FFF6E6"; sx.lineWidth = w; sx.lineCap = "round";
      const end = Math.min(vh + 10, by + 16 * u);
      sx.beginPath(); sx.moveTo(x, -10);
      for (let y = 0; y <= 40; y++) sx.lineTo(x + Math.sin((y / 40) * Math.PI) * Math.sin((y / 40) * Math.PI * 3 + dt * 9) * 0.35 * amp + Math.sin((y / 40) * Math.PI) * Math.sin(dt * (58 + i * 9)) * amp, (y / 40) * end);
      sx.stroke();
      sx.strokeStyle = "#2D0E22"; sx.lineWidth = 1; sx.globalAlpha = 0.35;
      sx.beginPath(); sx.moveTo(x + w / 2 + 1, 0); sx.lineTo(x + w / 2 + 1, end); if (amp < 0.2) sx.stroke(); sx.globalAlpha = 1;
    });
    if (alive && !calm) sraf = requestAnimationFrame(guitar);
  }
  function pull(i, force = 14) {
    str[i].a = force; str[i].t = performance.now();
    Suono.openString(i); navigator.vibrate?.(5);
    if (!sraf) sraf = requestAnimationFrame(guitar);
  }
  const strumAll = () => str.forEach((s, i) => { s.a = 16; s.t = performance.now(); if (!sraf) sraf = requestAnimationFrame(guitar); });
  const lastX = new Map();
  sc.addEventListener("pointerdown", (e) => {
    lastX.set(e.pointerId, e.clientX);
    const i = str.findIndex((_, k) => Math.abs(strX(k) - e.clientX) < 22);
    if (i >= 0) pull(i);
  });
  sc.addEventListener("pointermove", (e) => {
    const p = lastX.get(e.pointerId);
    if (p === undefined) return;
    str.forEach((_, i) => { const x = strX(i); if ((p < x) !== (e.clientX < x)) pull(i, Math.min(22, 8 + Math.abs(e.clientX - p))); });
    lastX.set(e.pointerId, e.clientX);
  });
  for (const t of ["pointerup", "pointercancel"]) addEventListener(t, (e) => { lastX.delete(e.pointerId); });
  addEventListener("resize", size);
  if (window.ResizeObserver) new ResizeObserver(size).observe(sc);
  size();
})();
