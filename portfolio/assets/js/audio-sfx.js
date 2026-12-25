// Pure Web Audio API Cyberpunk 2077 HUD Sound Synthesizer (zero external assets)
class CyberAudioEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
    this.lastHoverAt = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.boot();
    }
    return this.enabled;
  }

  tone(freq, duration, type = 'sine', volume = 0.045, freqEnd = null, delay = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  hover() {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 55) return;
    this.lastHoverAt = now;
    this.tone(880, 0.045, 'triangle', 0.025, 1320);
  }

  click() {
    if (!this.enabled) return;
    this.tone(620, 0.05, 'square', 0.03, 280);
    this.tone(1240, 0.06, 'sine', 0.025, 960, 0.02);
  }

  glitch() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 3;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  breachStep(step = 0) {
    if (!this.enabled) return;
    const base = 520 + step * 140;
    this.tone(base, 0.09, 'sawtooth', 0.03, base * 1.18);
  }

  breachSuccess() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.16, 'triangle', 0.045, n * 1.02, idx * 0.075);
    });
  }

  breachFail() {
    if (!this.enabled) return;
    this.tone(220, 0.16, 'sawtooth', 0.04, 110);
    this.tone(160, 0.22, 'square', 0.035, 90, 0.09);
  }

  boot() {
    if (!this.enabled) return;
    this.tone(110, 0.35, 'sawtooth', 0.03, 220);
    this.tone(440, 0.14, 'triangle', 0.03, 880, 0.12);
    this.tone(880, 0.16, 'sine', 0.035, 1320, 0.22);
  }
}

export const cyberAudio = new CyberAudioEngine();
