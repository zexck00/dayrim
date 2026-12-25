/* Dayrim gibberish: lets any voice babble along with a written line, in time with it. No other files or libraries needed.
   const v = (await (await fetch('sounds/voices.json')).json()).detective;
   const bank = await ctx.decodeAudioData(await (await fetch('sounds/' + v.syllables.file)).arrayBuffer());
   const line = DayrimVoices.say(ctx, out, bank, v, 'Have you seen my hat?', { onLetter: n => box.textContent = text.slice(0, n) });
   line.seconds is how long it takes, line.stop() ends it. The same word always gets the same gibberish. */
const DayrimVoices = (() => {
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return h; };
  const beats = w => /[a-z]/.test(w) ? Math.min(4, Math.max(1, (w.replace(/e$/, '').match(/[aeiouy]+/g) || []).length)) : Math.min(4, Math.ceil([...w].length / 2));
  /* turns a line into syllables: which one, when, how high, how loud, and how far the text has got */
  function plan(text, v, speed = 1) {
    const S = v.syllables, n = S.lengths.length, out = [], wide = Math.min(1.6, v.range / 6); let t = 0, prev = -1, phrase = [];
    const close = mark => { const m = phrase.length; phrase.forEach((p, i) => { const x = m > 1 ? i / (m - 1) : 1; let st = 1.1 - 2.4 * x + (p.up ? .9 : -.3); if (mark === '?') st = -.2 + (i === m - 1 ? 3.4 : p.up ? .6 : -.3); if (mark === '!') st = 2 - 1.2 * x + (p.up ? 1.2 : 0); p.rate = 2 ** (st * wide / 12); p.gain = (mark === '!' ? 1.25 : 1) * (p.up ? 1 : .82); }); phrase = []; };
    for (const m of text.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}]+)*|[.!?…,;:]/gu)) {
      const w = m[0].toLowerCase(), end = m.index + m[0].length;
      if (/^[.!?…,;:]$/.test(w)) { if (phrase.length) { close(w); t += (/[,;:]/.test(w) ? .16 : .30) / speed; } if (out.length) out.at(-1).letter = end; continue; }
      let h = hash(w); const b = beats(w);
      for (let i = 0; i < b; i++) {
        let s = b === 1 ? S.alone[h % S.alone.length] : h % n; if (s === prev) s = b === 1 ? S.alone[(h + 1) % S.alone.length] : (s + 1) % n; h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0; prev = s;
        const p = { s, t, up: i === (b > 2 ? 1 : 0), letter: m.index + Math.ceil(m[0].length * (i + 1) / b) }; out.push(p); phrase.push(p); t += S.lengths[s] * (i === b - 1 ? .96 : .86) / speed;
      }
      t += .015 / speed;
    }
    if (phrase.length) close('.'); return { list: out, seconds: t + .12 };
  }
  /* some browsers leave a sliver of silence before an MP3: find it once, and start that much later */
  function late(bank, S) { if (bank.dayrimLate === undefined) { const x = bank.getChannelData(0), m = Math.min(x.length, bank.sampleRate * .4); let i = 0; while (i < m && Math.abs(x[i]) <= .05) i++; const d = i / bank.sampleRate - S.begins; bank.dayrimLate = i < m && d > .012 && d < .12 ? d : 0; } return bank.dayrimLate; }
  function say(ctx, dest, bank, v, text, { speed = 1, volume = 1, onLetter, onEnd } = {}) {
    const p = plan(text, v, speed), t0 = ctx.currentTime + .03, slot = v.syllables.slot, on = [], clocks = [], skip = late(bank, v.syllables); let over = false;
    for (const q of p.list) {
      const n = ctx.createBufferSource(), g = ctx.createGain(), a = t0 + q.t, len = Math.min(slot - .04, v.syllables.lengths[q.s] * 1.35) / q.rate; n.buffer = bank; n.playbackRate.value = q.rate * (.99 + Math.random() * .02);
      g.gain.setValueAtTime(q.gain * volume, a); g.gain.setValueAtTime(q.gain * volume, a + len * .8); g.gain.linearRampToValueAtTime(0, a + len); n.connect(g); g.connect(dest); n.start(a, q.s * slot + skip, slot - .01); n.stop(a + len + .01); on.push(n);
      if (onLetter) clocks.push(setTimeout(() => onLetter(q.letter), (a - ctx.currentTime) * 1000));
    }
    const done = () => { if (!over) { over = true; onEnd?.(); } }; clocks.push(setTimeout(done, (p.seconds + .05) * 1000));
    return { seconds: p.seconds, stop() { clocks.forEach(clearTimeout); on.forEach(n => { try { n.stop(); } catch {} }); done(); } };
  }
  return { plan, say };
})();
if (typeof module !== 'undefined') module.exports = DayrimVoices;
