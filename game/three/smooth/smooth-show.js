// smooth-show.js: the character screen of Falcon EX, Pixie, June, Ivy, Selene and Ember. First the finished picture, then the hero comes to life: stands, runs, attacks, uses the ability and the ultimate, and starts again. A button plays one move.
//
//   const show = new SmoothShow(THREE, { load, lists, buttons, light, still });   // the same as for SmoothStage in smooth-stage.js
//   await show.open('june-ranger');         // the picture stands at once, the model comes behind it. false = another hero was asked for meanwhile. If the model doesn't come, the picture simply stays
//   const [w, h] = show.size(width, height, { left, right, top, bottom });   // the place on the screen. Gives the size to draw at: small on purpose, at most show.low points on the longer side, and shown larger
//   show.update(dt);  show.draw(renderer);  // every frame. draw() does nothing while only the picture is needed
//   show.picture                            // how much of the picture is to be seen over the moving hero: 1 = only the picture, 0 = it is gone. The game lays the picture over the canvas with this much opacity
//   show.press('june-ranger.Rain');         // a button. It plays with its sounds, and the round goes on by itself a few seconds later
//   show.playing                            // the button that is on
//   show.berserk();                         // berserk on or off: the change plays, and from then on the round is the one of berserk. show.berserk(true, { now: true }) leaves out the change, show.stage.animations = false does so every time
//   show.form, show.face                    // is the hero in berserk, and which picture belongs to that: falcon-ex.jpg or falcon-ex-berserk.jpg
//   show.stage                              // the stage behind it: turn(), zoom(), look(), views, speed
//   show.onSound / onBed / onHush / onChange / onWords / onForm   as on the stage. By itself the show is silent: only a button is heard. show.quiet = false lets the round be heard too
//   show.close();
import { SmoothStage } from './smooth-stage.js';

// what is played in a round, in this order. for = seconds, for moves that go on by themselves; times and every = pressed so often, so many seconds apart
export const ROUND = {
  'falcon-ex': [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Punch', times: 3, every: .5 }, { press: 'Tornado' }, { press: 'Dive' }, { press: 'Storm' }, { press: 'Stance', for: 3 }],
  'mirror-jester': [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Copy' }, { press: 'Ultimate' }, { press: 'Stance', for: 3 }],
  'june-ranger': [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Fire' }, { press: 'Rain' }, { press: 'Stance', for: 3 }],
  ivy: [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Gas' }, { press: 'Ultimate' }, { press: 'Stance', for: 3 }],
  selene: [{ press: 'Stance', for: 1.8 }, { press: 'Fast', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Field' }, { press: 'Ultimate' }, { press: 'Stance', for: 3 }],
  ember: [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Green' }, { press: 'Meteors' }, { press: 'Ultimate' }, { press: 'Stance', for: 3 }],
};
export const RAGE = {
  'falcon-ex': [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Punch', times: 3, every: .3 }, { press: 'Tornado' }, { press: 'MaxStorm' }, { press: 'Stance', for: 3 }],
  'mirror-jester': [{ press: 'Stance', for: 1.8 }, { press: 'Three' }, { press: 'Red' }, { press: 'Ultra' }, { press: 'Dimension' }, { press: 'Stance', for: 3 }],
  'june-ranger': [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Echo' }, { press: 'Stance', for: 3 }],
  ivy: [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Tide' }, { press: 'Stance', for: 3 }],
  selene: [{ press: 'Stance', for: 1.8 }, { press: 'Fast', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Death' }, { press: 'Stance', for: 3 }],
  ember: [{ press: 'Stance', for: 1.8 }, { press: 'Run', for: 1.9 }, { press: 'Three' }, { press: 'Red' }, { press: 'Hour' }, { press: 'Stance', for: 3 }],
};
const PICTURE = 2.2, FADE = .45, AFTER = 5;   // seconds: the picture alone, the change to the moving hero, and how long the show waits after a button

export class SmoothShow {
  constructor(THREE, o) {
    this.stage = new SmoothStage(THREE, o); this.still = !!o.still; this.low = 540; this.quiet = true; this.hero = null; this.time = 0; this.alive = null; this.at = -1; this.t = 0; this.pressed = 0; this.idle = 0; this.hand = false; this.failed = null; this.turns = 0;
    this.onSound = this.onBed = this.onHush = this.onChange = this.onWords = this.onForm = null; const s = this.stage, heard = () => this.hand || !this.quiet; s.onSound = x => heard() && this.onSound?.(x); s.onBed = b => { if (!b || heard()) this.onBed?.(b); }; s.onHush = () => this.onHush?.(); s.onChange = c => this.onChange?.(c); s.onWords = w => this.onWords?.(w); s.onForm = f => this.onForm?.(f);
  }
  get playing() { return this.alive === null ? null : this.stage.playing; }
  get form() { return this.stage.rages.has(this.hero); }
  get face() { const c = this.stage.info.casts.find(c => c.id === this.hero); return !c ? null : this.form ? c.berserk.picture : c.picture; }
  #round() { return (this.form ? RAGE : ROUND)[this.hero]; }
  get picture() { return this.alive === null ? 1 : Math.max(0, 1 - (this.time - this.alive) / FADE); }
  async open(hero) { if (this.hero === hero && !this.failed) return true; const mine = ++this.turns; this.hero = hero; this.time = 0; this.alive = null; this.at = -1; this.t = 0; this.hand = false; this.failed = null; try { return await this.stage.open(hero) && mine === this.turns; } catch (e) { if (mine === this.turns) this.failed = e; return mine === this.turns; } }
  /** The place on the screen in points. Gives the size to draw at. */
  size(width, height, free) { this.stage.size(width, height, free); const k = Math.min(1, this.low / Math.max(width, height)); return [Math.max(1, Math.round(width * k)), Math.max(1, Math.round(height * k))]; }
  /** Berserk on or off. false = not now: no hero yet, or the change is playing. */
  berserk(on = !this.form, o = {}) { if (this.failed || !this.stage.ready) return false; if (this.stage.turning) return false; this.hand = true; this.idle = 0; if (this.alive === null) this.alive = this.time; return this.stage.berserk(on, o); }
  async press(id) { const hero = id.split('.')[0]; if (this.hero !== hero) await this.open(hero); if (this.failed || this.hero !== hero) return false; this.hand = true; this.idle = 0; if (this.alive === null) this.alive = this.time; return this.stage.press(id); }
  update(dt) {
    dt = Math.min(dt, .25); this.time += dt; const s = this.stage; if (!s.ready) return; if (this.alive === null) { if (this.time < PICTURE) return; this.alive = this.time; if (!this.still) this.#next(); } s.update(dt); if (this.still) return;
    if (this.hand) { this.idle = s.resting ? this.idle + dt : 0; if (this.idle > AFTER) { this.hand = false; this.onHush?.(); this.onBed?.(null); this.at = -1; this.#next(); } return; }
    const step = this.#round()[this.at]; if (!step) return this.#next(); this.t += dt; if (step.times && this.pressed < step.times && this.t >= this.pressed * step.every) { this.pressed++; s.press(`${this.hero}.${step.press}`); return; }
    if (step.for ? this.t >= step.for : s.resting) { this.idle += dt; if (step.for || this.idle > .35) this.#next(); } else this.idle = 0;
  }
  #next() { this.at = (this.at + 1) % this.#round().length; this.t = 0; this.idle = 0; this.pressed = 1; this.stage.press(`${this.hero}.${this.#round()[this.at].press}`); }
  draw(renderer) { return this.alive === null ? false : this.stage.draw(renderer); }
  close() { this.turns++; this.hero = null; this.alive = null; this.at = -1; this.stage.close(); }
}
