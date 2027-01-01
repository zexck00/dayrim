// smooth-sounds.js: plays what the stage asks for, through the game's own loudness. Use it, or the game's own player if that can do the same.
//
//   import { SmoothSounds } from './smooth-sounds.js';
//   const sounds = new SmoothSounds({ context, out, url });   // context = the game's AudioContext, out = the node that everything goes through (mainOut()), url(file) = where that sound file is
//   stage.onSound = s => sounds.play(s);  stage.onBed = b => sounds.bed(b);  stage.onHush = () => sounds.hush();
//   sounds.load(stage.soundFiles);                            // once a hero is there. A sound that hasn't come yet stays silent instead of coming late
//   sounds.slow = .55;                                        // with Slow, as on the page. 1 = normal
//
// The clay stage asks for its sounds with the same fields, so one player is enough for both.
export class SmoothSounds {
  constructor({ context, out, url }) { this.ac = context; this.out = out; this.url = url; this.clips = new Map(); this.on = new Set(); this.word = this.under = null; this.pace = 1; }
  async load(files) { await Promise.all([...files].map(f => this.#clip(f).done)); }
  #clip(file) { const had = this.clips.get(file); if (had) return had; const c = { buffer: null, done: null }; this.clips.set(file, c); c.done = (async () => { try { const r = await fetch(this.url(file)); if (!r.ok) throw new Error(r.status); c.buffer = await this.ac.decodeAudioData(await r.arrayBuffer()); } catch { this.clips.delete(file); } })(); return c; }
  #start({ file, gain = 1, rate = 1, part }, round) {
    const b = this.#clip(file).buffer; if (!b) return null; const s = this.ac.createBufferSource(), g = this.ac.createGain(), q = { s, g, gain, rate, file }; s.buffer = b; s.playbackRate.value = rate * this.pace; g.gain.value = gain; s.connect(g); g.connect(this.out);
    if (round) { s.loop = true; [s.loopStart, s.loopEnd] = part ?? [0, b.duration]; } this.on.add(q); s.onended = () => { this.on.delete(q); g.disconnect(); }; return q;
  }
  #end(q, after, fade) { const t = this.ac.currentTime + after, g = q.g.gain; g.setValueAtTime(q.gain, t); g.linearRampToValueAtTime(0, t + fade); q.s.stop(t + fade + .02); }
  /** One sound, now. seconds = goes round for so long. skip = seconds to leave out at its beginning. voice = one word at a time. */
  play(s) { const q = this.#start(s, !!s.seconds); if (!q) return; if (s.voice) { if (this.word && this.on.has(this.word)) this.word.s.stop(); this.word = q; } q.s.start(0, s.skip ?? 0); if (s.seconds) this.#end(q, s.seconds / this.pace, .25); }
  /** The sound under a move. null = silence. */
  bed(b) {
    const u = this.under, t = this.ac.currentTime; if (u && b?.file === u.file) { u.gain = b.gain; u.g.gain.setTargetAtTime(b.gain, t, .06); return; } if (u) this.#end(u, 0, .15); this.under = null; if (!b) return;
    const q = this.#start(b, true); if (!q) return; q.g.gain.value = 0; q.g.gain.setTargetAtTime(b.gain, t, .05); q.s.start(); this.under = q;
  }
  set slow(k) { this.pace = k; if (this.under) this.under.s.playbackRate.value = k; }
  /** Everything stops, softly. */
  hush() { this.under = this.word = null; for (const q of this.on) this.#end(q, 0, .08); }
}
