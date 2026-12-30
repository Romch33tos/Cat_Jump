export class CozyAudio {
  constructor() { this.ctx = null; this.muted = false; }
  init() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }
  toggleMute() { this.muted = !this.muted; if (!this.muted) this.init(); return this.muted; }
  playTone(f1, f2, dur, type = 'sine', vol = 0.11, del = 0) {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime + del;
    const osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(f1, now);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g); g.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + dur);
  }
  playJump() { this.playTone(340, 720, 0.14, 'sine', 0.1); }
  playLand() { this.playTone(220, 140, 0.06, 'sine', 0.075); }
  playClick() { this.playTone(520, 780, 0.07, 'sine', 0.09); }
  playStomp() { this.playTone(440, 880, 0.12, 'triangle', 0.11); this.playTone(660, 1100, 0.14, 'sine', 0.09, 0.05); }
  playBonk() { this.playTone(260, 130, 0.16, 'triangle', 0.14); }
  playRecordFlag() { this.playTone(523, 523, 0.09, 'sine', 0.11); this.playTone(784, 1046, 0.22, 'triangle', 0.13, 0.1); }
  playSplash() { this.playTone(180, 65, 0.18, 'sine', 0.18); this.playTone(320, 760, 0.2, 'sine', 0.14, 0.08); }
}

export const audio = new CozyAudio();
