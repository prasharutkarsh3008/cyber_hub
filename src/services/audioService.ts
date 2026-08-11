// Web Audio API Sound Synthesizer for retro retro audio SFX

import { OSVersion } from '../types';

let audioCtx: AudioContext | null = null;
let globalSoundEnabled = true;

export function setGlobalSoundEnabled(enabled: boolean) {
  globalSoundEnabled = enabled;
}

export function isGlobalSoundEnabled(): boolean {
  return globalSoundEnabled;
}

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes Windows 7 Aero Glass Startup Chime using crystalline Web Audio API oscillators
 */
export function playWin7StartupChime() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Windows 7 chord notes: F#4, A#4, C#5, F#5, G#5, C#6
    const freqs = [369.99, 466.16, 554.37, 739.99, 830.61, 1108.73];
    const startTime = now + 0.05;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime + idx * 0.08);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.22, startTime + idx * 0.08 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0005, startTime + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime + idx * 0.08);
      osc.stop(startTime + 2.7);
    });
  } catch (e) {
    console.warn('Audio Win7 chime sound error:', e);
  }
}

/**
 * Plays appropriate chime when switching OS framework
 */
export function playOSSwitchSFX(targetOS: OSVersion) {
  if (!globalSoundEnabled) return;
  if (targetOS === 'win7') {
    playWin7StartupChime();
  } else {
    playBootSound();
  }
}

/**
 * Synthesizes Windows XP Startup Chime using Web Audio API harmonic oscillators
 */
export function playBootSound() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Windows XP chord notes: Eb4, Bb4, Eb5, G5, Bb5, Eb6
    const freqs = [311.13, 466.16, 622.25, 783.99, 932.33, 1244.51];
    const startTime = now + 0.1;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, startTime + idx * 0.12);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + idx * 0.12 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 2.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime + idx * 0.12);
      osc.stop(startTime + 3.0);
    });
  } catch (e) {
    console.warn('Audio boot sound error:', e);
  }
}

/**
 * Start Session Button Click SFX - Sharp tactile mechanical switch + rising power synth tone
 */
export function playStartSessionSFX() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // 1. Tactile mechanical switch click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'square';
    clickOsc.frequency.setValueAtTime(1400, now);
    clickOsc.frequency.exponentialRampToValueAtTime(120, now + 0.05);

    clickGain.gain.setValueAtTime(0.3, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.05);

    // 2. Rising power-up chime (C5 -> E5 -> G5 -> C6)
    const freqs = [523.25, 659.25, 783.99, 1046.50];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + 0.06 + i * 0.07);

      gain.gain.setValueAtTime(0, now + 0.06 + i * 0.07);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.08 + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45 + i * 0.07);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + 0.06 + i * 0.07);
      osc.stop(now + 0.5 + i * 0.07);
    });
  } catch (e) {
    console.warn('Start session sound error:', e);
  }
}

/**
 * Retro WinXP UI Click SFX
 */
export function playClickSFX() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  } catch (e) {
    // ignore
  }
}

/**
 * MSN Messenger Nudge sound (loud vibrating alert synth)
 */
export function playNudgeSFX() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Vibration buzzer sequence
    for (let i = 0; i < 6; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150 + i * 20, now + i * 0.08);

      gain.gain.setValueAtTime(0.2, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, now + (i + 1) * 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.08);
      osc.stop(now + (i + 1) * 0.08);
    }
  } catch (e) {
    // ignore
  }
}

/**
 * CS 1.6 Gunshot SFX Synthesizer
 */
export function playGunshotSFX(type: 'awp' | 'ak47' | 'deagle' | 'knife' = 'ak47') {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (type === 'awp') {
      // Deep heavy AWP sniper cannon boom
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + 0.35);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now);
      noise.stop(now + 0.4);
    } else if (type === 'knife') {
      // Sharp metallic knife slash
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(2200, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else {
      // AK47 or Deagle punchy shot
      const bufferSize = ctx.sampleRate * 0.15;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(type === 'deagle' ? 1400 : 1800, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now);
      noise.stop(now + 0.15);
    }
  } catch (e) {
    // ignore
  }
}

/**
 * CS Headshot metallic ding SFX
 */
export function playHeadshotSFX() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(2400, now);
    osc.frequency.exponentialRampToValueAtTime(1800, now + 0.15);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.2);
  } catch (e) {
    // ignore
  }
}

/**
 * Counter-Strike Radio Beep SFX
 */
export function playCSRadioSFX() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.setValueAtTime(1600, now + 0.06);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.16);
  } catch (e) {
    // ignore
  }
}

/**
 * 56k Modem dialup sound synthesis snippet
 */
export function playModemDialSFX() {
  if (!globalSoundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Dial tones
    [350, 440, 941, 1336].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.4);
    });
  } catch (e) {
    // ignore
  }
}
