/**
 * Audio Engine using Web Audio API
 * Generates custom synthesized sounds for Adhan, Chime, Bell, Beep, Tasbih clicks, and 100-cycle alerts.
 */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isAlarmRinging = false;
    this.alarmTimeout = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTasbihClick() {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playCycleAlert() {
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.value = freq;

      const startTime = this.ctx.currentTime + index * 0.12;
      const duration = 0.35;

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.3, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  }

  playTonePattern(type = 'chime') {
    this.init();
    if (!this.ctx) return 1000;

    const now = this.ctx.currentTime;

    if (type === 'adhan') {
      const notes = [
        { freq: 440.00, start: 0.0, dur: 0.45 },
        { freq: 466.16, start: 0.45, dur: 0.35 },
        { freq: 554.37, start: 0.80, dur: 0.65 },
        { freq: 587.33, start: 1.45, dur: 0.55 },
        { freq: 554.37, start: 2.00, dur: 0.80 }
      ];
      notes.forEach(n => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.start);

        gain.gain.setValueAtTime(0.001, now + n.start);
        gain.gain.linearRampToValueAtTime(0.35, now + n.start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.05);
      });
      return 3200;
    }

    if (type === 'bell') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, now);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.45);
      return 1600;
    }

    if (type === 'beep') {
      [0, 0.22].forEach(offset => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(880, now + offset);

        gain.gain.setValueAtTime(0.18, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.15);
      });
      return 1000;
    }

    const freqs = [587.33, 880.00];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.22);

      gain.gain.setValueAtTime(0.35, now + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.22 + 0.65);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.22);
      osc.stop(now + idx * 0.22 + 0.7);
    });
    return 1400;
  }

  playTestTone(type = 'chime') {
    this.stopAlarmTone();
    this.playTonePattern(type);
  }

  startAlarmTone(type = 'chime') {
    this.init();
    if (this.isAlarmRinging) return;
    this.isAlarmRinging = true;

    const loop = () => {
      if (!this.isAlarmRinging) return;
      const interval = this.playTonePattern(type);
      this.alarmTimeout = setTimeout(loop, interval);
    };

    loop();
  }

  stopAlarmTone() {
    this.isAlarmRinging = false;
    if (this.alarmTimeout) {
      clearTimeout(this.alarmTimeout);
      this.alarmTimeout = null;
    }
  }
}

window.audioEngine = new AudioEngine();
