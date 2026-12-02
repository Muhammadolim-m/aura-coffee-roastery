class CafeAmbience {
  constructor() {
    this.isPlaying = false;
    this.audioCtx = null;
    this.noiseNode = null;
    this.gainNode = null;
    this.oscillatorNodes = [];
  }

  play() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return false;

      this.audioCtx = new AudioContext();

      const bufferSize = this.audioCtx.sampleRate * 2;
      const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }

      this.noiseNode = this.audioCtx.createBufferSource();
      this.noiseNode.buffer = noiseBuffer;
      this.noiseNode.loop = true;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, this.audioCtx.currentTime);

      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(0.04, this.audioCtx.currentTime);

      this.noiseNode.connect(filter);
      filter.connect(this.gainNode);
      this.gainNode.connect(this.audioCtx.destination);
      this.noiseNode.start();

      const freqs = [196.0, 246.94, 293.66, 392.0];
      this.oscillatorNodes = freqs.map((freq) => {
        const osc = this.audioCtx.createOscillator();
        const oscGain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        oscGain.gain.setValueAtTime(0.008, this.audioCtx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(this.audioCtx.destination);
        osc.start();
        return { osc, oscGain };
      });

      this.isPlaying = true;
      return true;
    } catch (e) {
      console.warn('Audio Context error:', e);
      return false;
    }
  }

  stop() {
    if (this.noiseNode) {
      try { this.noiseNode.stop(); } catch {}
      this.noiseNode.disconnect();
    }
    if (this.oscillatorNodes.length) {
      this.oscillatorNodes.forEach((item) => {
        try { item.osc.stop(); } catch {}
        item.osc.disconnect();
      });
      this.oscillatorNodes = [];
    }
    if (this.audioCtx) {
      try { this.audioCtx.close(); } catch {}
      this.audioCtx = null;
    }
    this.isPlaying = false;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.play();
  }
}

export const cafeAmbience = new CafeAmbience();
