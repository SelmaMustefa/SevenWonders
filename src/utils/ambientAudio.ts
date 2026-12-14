/**
 * Generative cinematic ambient soundscape built with the Web Audio API.
 * Off by default; smoothly fades in warm orchestral fifths and gentle filtered motion
 * when toggled on by the visitor, with zero external media dependencies.
 */
class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private isPlaying = false;

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (this.isPlaying || typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.055, now + 2.2);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.Q.setValueAtTime(0.8, now);

    // Gentle LFO breathing on the filter cutoff
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.09, now);
    lfoGain.gain.setValueAtTime(160, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    // Warm D-major9 drone chord (D2, A2, F#3, A3, E4)
    const frequencies = [73.42, 110.0, 185.0, 220.0, 329.63];
    const oscs: OscillatorNode[] = [];

    frequencies.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const voiceGain = this.ctx.createGain();
      osc.type = idx < 2 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // Subtle organic detune for acoustic warmth
      osc.detune.setValueAtTime((idx - 2) * 3.5, now);
      voiceGain.gain.setValueAtTime(idx < 2 ? 0.32 : 0.12, now);

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(now);
      oscs.push(osc);
    });

    filter.connect(masterGain);
    masterGain.connect(this.ctx.destination);

    this.masterGain = masterGain;
    this.oscillators = oscs;
    this.lfo = lfo;
    this.isPlaying = true;
  }

  public stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const gainNode = this.masterGain;
    const oscs = [...this.oscillators];
    const lfo = this.lfo;

    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(Math.max(gainNode.gain.value, 0.0001), now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      });
      if (lfo) {
        try {
          lfo.stop();
          lfo.disconnect();
        } catch {
          // Ignore already stopped LFO
        }
      }
      gainNode.disconnect();
    }, 900);

    this.oscillators = [];
    this.lfo = null;
    this.masterGain = null;
    this.isPlaying = false;
  }
}

export const ambientSoundscape = new AmbientSoundscape();
