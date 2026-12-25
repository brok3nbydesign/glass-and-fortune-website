/* Every sound on the page apart from Morrow's voice, made from the same glass
   as the die (components/dice/glassImpactSound.js). Nothing is downloaded and
   nothing plays before the visitor presses something. One mute, remembered,
   covers all of it.

   A plain press on any button or link makes a quiet tap by itself. Give an
   element data-sound="flick" to change that, or data-sound="none" when it
   calls play() itself or should stay silent. */
import {useSyncExternalStore} from 'react';
import {createDiceAudio, PARTIALS} from './components/dice/glassImpactSound.js';

const KEY = 'gf-site-muted';
const VOLUME = 0.6;

/* The sounds themselves, for any audio context: the page's own, or an offline
   one when they are being measured. */
export function createSounds(ctx, out) {
  const die = createDiceAudio({context: ctx, destination: out, volume: 0.75});
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  /* swell up over `rise`, die away by `end` */
  const shape = (at, rise, end, level) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + rise);
    g.gain.exponentialRampToValueAtTime(0.0001, at + end);
    g.connect(out);
    return g;
  };
  /* one glass note, with the die's own overtones */
  const glass = (at, freq, level, length = 1, rise = 0.003) => PARTIALS.forEach(p => {
    const o = ctx.createOscillator();
    const end = p.decay * length + rise;
    o.frequency.value = freq * p.ratio;
    o.connect(shape(at, rise, end, level * p.level));
    o.start(at);
    o.stop(at + end + 0.02);
  });
  /* moving air: paper, wax, a shimmer */
  const air = (at, end, level, from, to, type = 'bandpass', q = 0.8, rise = 0.01) => {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = noise;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(to, at + end);
    s.connect(f);
    f.connect(shape(at, rise, end, level));
    s.start(at, Math.random() * 0.4, end + 0.02);
  };
  const strike = (at, strength, slot = 2, surface = 'glass') => die.impact({when: Math.max(0, at - ctx.currentTime), strength, die: slot, surface});
  const flick = (at, level = 0.36) => air(at, 0.1, level, 1500, 4200);

  /* five notes that sit well together in any order, low to high */
  const NOTES = [587, 698, 784, 880, 1047];
  const note = i => NOTES[i % 5] * 2 ** Math.floor(i / 5);

  return {
    tap(at) { air(at, 0.045, 0.34, 900, 500, 'lowpass', 0.7, 0.002); glass(at, 1760, 0.06, 0.45); },
    flick(at) { flick(at); },
    pick(at, i = 0) { glass(at, note(i + 5), 0.075, 0.9); air(at, 0.02, 0.05, 5000, 5000, 'highpass', 0.7, 0.002); },
    drop(at, i = 0) { glass(at, note(i), 0.05, 0.6); },
    /* rolls over one edge, then sits down on the new face */
    turn(at, i = 0) { strike(at + 0.03, 0.18, i); strike(at + 0.24, 0.55, i); },
    /* dye running through glass: no strike, just light */
    tint(at, i = 0) {
      air(at, 0.5, 0.045, 2500, 8000, 'bandpass', 2, 0.16);
      [0, 2, 4].forEach((n, k) => glass(at + k * 0.07, note(i + n + 5), 0.045, 2, 0.05));
    },
    recast(at, i = 0) { flick(at, 0.2); strike(at + 0.34, 0.7, i); strike(at + 0.47, 0.35, i); strike(at + 0.56, 0.2, i); },
    /* the better the hand, the longer the climb */
    cast(at, tier = 'plain') {
      const climb = {poor: [2, 0], plain: [0, 2, 4], fine: [0, 2, 4, 5, 7], grand: [0, 2, 4, 5, 7, 9, 10]}[tier];
      strike(at, 0.5);
      climb.forEach((n, k) => glass(at + 0.06 + k * 0.095, note(n), 0.085, k === climb.length - 1 ? 4 : 1.8));
      if (tier === 'grand') air(at + 0.5, 0.9, 0.04, 3000, 9000, 'bandpass', 2, 0.25);
    },
    deal(at) { for (let i = 0; i < 5; i++) { strike(at + 0.34 + i * 0.07, 0.35, i); strike(at + 0.6 + i * 0.07, 0.15, i); } },
    /* the wax gives, the paper tears, six cards slide out */
    seal(at) {
      strike(at, 0.45, 0, 'wood');
      air(at, 0.05, 0.3, 1800, 700, 'lowpass', 0.7, 0.002);
      air(at + 0.05, 0.24, 0.11, 900, 3800, 'bandpass', 0.7, 0.05);
      for (let i = 0; i < 6; i++) flick(at + 0.3 + i * 0.07, 0.24);
    },
    card(at, i = 0) { flick(at, 0.24); glass(at + 0.07, note(i + 3), 0.05, 1.2); },
    done(at) { [0, 2, 5].forEach((n, k) => glass(at + k * 0.11, note(n + 2), 0.07, k === 2 ? 3 : 1.6)); },
  };
}

let ctx = null, master = null, sounds = null, last = -1;
const stats = {};
const listeners = new Set();
let muted = false;
try { muted = localStorage.getItem(KEY) === '1'; } catch { /* private mode */ }

/* One audio context for the whole page. Browsers only let it start from a
   press, so this is first called from one. */
export function audioContext() {
  if (!ctx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    try { ctx = new Ctor(); } catch { return null; }
    master = ctx.createGain();
    master.gain.value = muted ? 0 : VOLUME;
    master.connect(ctx.destination);
    sounds = createSounds(ctx, master);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  return ctx;
}

export function play(name, detail) {
  if (muted || !audioContext()) return;
  const now = ctx.currentTime;
  /* a double press is one sound, not two on top of each other */
  if (name === 'tap' && now > 0 && now - last < 0.05) return;
  last = now;
  stats[name] = (stats[name] || 0) + 1;
  sounds[name](now + 0.005, detail);
}

export const isMuted = () => muted;
export const onMuted = fn => { listeners.add(fn); return () => listeners.delete(fn); };
export function setMuted(on) {
  muted = on;
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* private mode */ }
  if (master) master.gain.setTargetAtTime(on ? 0 : VOLUME, ctx.currentTime, 0.02);
  listeners.forEach(fn => fn());
  if (!on) play('tap');
}
export const useMuted = () => useSyncExternalStore(onMuted, isMuted);

export function listenForPresses() {
  const press = e => {
    const el = e.target.closest?.('a[href], button, summary');
    const name = el?.dataset.sound || 'tap';
    if (el && name !== 'none') play(name);
  };
  document.addEventListener('click', press, true);
  /* The automated checks read this; it is inert otherwise. */
  window.__siteSound = () => ({...stats, state: ctx ? ctx.state : 'none', muted});
  return () => document.removeEventListener('click', press, true);
}
