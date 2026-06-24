/**
 * ResQ AI - Web Audio Synthesizer Engine
 * 
 * Synthesizes gorgeous, zero-latency, high-fidelity retro-futuristic sound effects
 * and ambient soundscapes directly in the browser using the Web Audio API.
 * Bypasses network/CORS delays, works 100% offline, and satisfies the browser's
 * user-interaction audio start policies.
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private currentAmbienceNode: AudioNode | null = null;
  private currentAmbienceSources: { stop: () => void }[] = [];
  private isMuted: boolean = false;
  private volume: number = 0.5;

  private init() {
    if (this.ctx) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) {
        console.warn("Web Audio API not supported in this browser.");
        return;
      }
      this.ctx = new AudioCtxClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.error("Failed to initialize AudioContext", e);
    }
  }

  private resume() {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(mute ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  /**
   * Play a high-tech Radar Ping sound effect, optimized for deadline gravity.
   * @param priority Urgent, high, medium, or low
   */
  public playRadarPing(priority: 'urgent' | 'high' | 'medium' | 'low') {
    this.resume();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    
    // Create voice nodes
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gainNode = this.ctx.createGain();

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.masterGain);

    if (priority === 'urgent') {
      // Alarm pulse: Dual intense frequencies descending quickly
      osc.type = "sawtooth";
      osc2.type = "sine";
      
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.3);
      
      osc2.frequency.setValueAtTime(440, now);
      osc2.frequency.exponentialRampToValueAtTime(110, now + 0.3);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1500, now);
      filter.frequency.exponentialRampToValueAtTime(400, now + 0.35);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.4, now + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.45);
      osc2.stop(now + 0.45);

      // Play a quick second secondary response echoing the alarm
      setTimeout(() => {
        this.playRadarPingSubAlarm();
      }, 150);

    } else if (priority === 'high') {
      // Intense sonar ping
      osc.type = "sine";
      osc2.type = "triangle";
      
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.5);
      
      osc2.frequency.setValueAtTime(659.25, now); // E5
      osc2.frequency.exponentialRampToValueAtTime(329.63, now + 0.5);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2000, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + 0.6);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.35, now + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.6);
      osc2.stop(now + 0.6);

    } else if (priority === 'medium') {
      // Standard deep melodic sonar ping
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now); // A4
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.8);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.3, now + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      osc.start(now);
      osc.stop(now + 0.8);

    } else {
      // Safe zone: Soft pure sine echo
      osc.type = "sine";
      osc.frequency.setValueAtTime(329.63, now); // E4
      osc.frequency.exponentialRampToValueAtTime(164.81, now + 1.2);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc.start(now);
      osc.stop(now + 1.2);
    }
  }

  private playRadarPingSubAlarm() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(this.masterGain);

    osc.type = "sine";
    osc.frequency.setValueAtTime(783.99, now); // G5
    osc.frequency.exponentialRampToValueAtTime(392, now + 0.2);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.start(now);
    osc.stop(now + 0.22);
  }

  /**
   * Action completed triumph arpeggio.
   */
  public playSuccessChime() {
    this.resume();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; // C4, E4, G4, C5, E5, G5
    const noteDuration = 0.06;

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(this.masterGain!);

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * noteDuration);

      gainNode.gain.setValueAtTime(0, now + idx * noteDuration);
      gainNode.gain.linearRampToValueAtTime(0.12, now + idx * noteDuration + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + idx * noteDuration + 0.25);

      osc.start(now + idx * noteDuration);
      osc.stop(now + idx * noteDuration + 0.3);
    });
  }

  /**
   * Crisp UI click feedback
   */
  public playClick() {
    this.resume();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(this.masterGain);

    osc.type = "sine";
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.15, now + 0.002);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  /**
   * Play simple system gong sound
   */
  public playGong() {
    this.resume();
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(this.masterGain);

    osc.type = "triangle";
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 1.5);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(165, now);
    osc2.frequency.exponentialRampToValueAtTime(82.5, now + 1.5);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.35, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.5);
    osc2.stop(now + 1.5);
  }

  /**
   * Synthesizes infinite real-time focus soundscapes using Web Audio generators
   */
  public startAmbience(type: 'lofi' | 'rain' | 'space') {
    this.resume();
    this.stopAmbience();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;

    if (type === 'rain') {
      // 🌧️ Synthesize realistic organic falling rain (noise generator + filter modulation)
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const rainFilter = this.ctx.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.value = 850;
      rainFilter.Q.value = 0.6;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 1200;

      const gainNode = this.ctx.createGain();
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.22, now + 1.5); // smooth fade in

      whiteNoise.connect(rainFilter);
      rainFilter.connect(lowpass);
      lowpass.connect(gainNode);
      gainNode.connect(this.masterGain);

      whiteNoise.start();

      this.currentAmbienceSources.push({
        stop: () => {
          try {
            gainNode.gain.setValueAtTime(gainNode.gain.value, this.ctx!.currentTime);
            gainNode.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + 1);
            setTimeout(() => {
              try { whiteNoise.stop(); } catch (err) {}
            }, 1100);
          } catch (e) {}
        }
      });

    } else if (type === 'space') {
      // 🌌 Deep sci-fi ambient humming drone (deep frequencies modulated by sub LFOs)
      const droneL = this.ctx.createOscillator();
      const droneR = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const gainNode = this.ctx.createGain();

      droneL.type = "sawtooth";
      droneL.frequency.value = 73.42; // D2
      
      droneR.type = "triangle";
      droneR.frequency.value = 73.92; // slightly detuned D2

      lfo.type = "sine";
      lfo.frequency.value = 0.15; // ultra slow breathing rate
      lfoGain.gain.value = 150; // modulates filter cutoff between ~200Hz - 500Hz

      filter.type = "lowpass";
      filter.frequency.value = 350;
      filter.Q.value = 2.5;

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.3, now + 2); // slow fade-in

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      droneL.connect(filter);
      droneR.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.masterGain);

      lfo.start();
      droneL.start();
      droneR.start();

      this.currentAmbienceSources.push({
        stop: () => {
          try {
            gainNode.gain.setValueAtTime(gainNode.gain.value, this.ctx!.currentTime);
            gainNode.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + 1.5);
            setTimeout(() => {
              try {
                lfo.stop();
                droneL.stop();
                droneR.stop();
              } catch (err) {}
            }, 1600);
          } catch (e) {}
        }
      });

    } else if (type === 'lofi') {
      // 🎹 Chill synthetic chord machine loop (plays gentle, slow triangle wave chords with vinyl crackle)
      const chordNotes = [
        [146.83, 220.00, 261.63, 329.63, 392.00], // Dm9 chord: D3, A3, C4, E4, G4
        [130.81, 196.00, 246.94, 311.13, 392.00], // Cmaj9 chord: C3, G3, B3, Eb4, G4
        [146.83, 220.00, 261.63, 329.63, 392.00], // Dm9
        [110.00, 164.81, 220.00, 261.63, 329.63]  // Am9 chord: A2, E3, A3, C4, E4
      ];

      let chordIndex = 0;
      const delayBetweenChords = 6000; // Play chord every 6 seconds
      const lofiGain = this.ctx.createGain();
      lofiGain.gain.setValueAtTime(0, now);
      lofiGain.gain.linearRampToValueAtTime(0.28, now + 1.5);
      lofiGain.connect(this.masterGain);

      // Synthesize vintage vinyl crackle dust
      const bufferSize = 0.5 * this.ctx.sampleRate;
      const dustBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = dustBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // Generates click sparkles
        data[i] = Math.random() > 0.992 ? (Math.random() * 0.15) : 0;
      }
      const dustNode = this.ctx.createBufferSource();
      dustNode.buffer = dustBuffer;
      dustNode.loop = true;
      const dustFilter = this.ctx.createBiquadFilter();
      dustFilter.type = "highpass";
      dustFilter.frequency.value = 4000;
      const dustGain = this.ctx.createGain();
      dustGain.gain.value = 0.1;

      dustNode.connect(dustFilter);
      dustFilter.connect(dustGain);
      dustGain.connect(lofiGain);
      dustNode.start();

      let activeOscillators: OscillatorNode[] = [];
      let nextChordTimeout: any = null;

      const playChord = () => {
        if (!this.ctx || !lofiGain) return;
        const cTime = this.ctx.currentTime;
        const activeNotes = chordNotes[chordIndex];
        chordIndex = (chordIndex + 1) % chordNotes.length;

        // Stop past chord voices cleanly
        activeOscillators.forEach(o => {
          try {
            o.stop(cTime + 0.5);
          } catch (e) {}
        });
        activeOscillators = [];

        // Spawn voice oscillators
        activeNotes.forEach(freq => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const voiceFilter = this.ctx.createBiquadFilter();
          const voiceGain = this.ctx.createGain();

          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, cTime);

          voiceFilter.type = "lowpass";
          voiceFilter.frequency.setValueAtTime(500, cTime); // Mellow lowpass retro cut

          voiceGain.gain.setValueAtTime(0, cTime);
          // Slow dreamy attack
          voiceGain.gain.linearRampToValueAtTime(0.06, cTime + 1.2);
          // Dreamy release envelope
          voiceGain.gain.setValueAtTime(0.06, cTime + 4.0);
          voiceGain.gain.exponentialRampToValueAtTime(0.001, cTime + 5.5);

          osc.connect(voiceFilter);
          voiceFilter.connect(voiceGain);
          voiceGain.connect(lofiGain);

          osc.start(cTime);
          activeOscillators.push(osc);
        });

        // Loop next chord
        nextChordTimeout = setTimeout(playChord, delayBetweenChords);
      };

      // Trigger first chord play loop
      playChord();

      this.currentAmbienceSources.push({
        stop: () => {
          clearTimeout(nextChordTimeout);
          try {
            lofiGain.gain.setValueAtTime(lofiGain.gain.value, this.ctx!.currentTime);
            lofiGain.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + 1);
            setTimeout(() => {
              try {
                dustNode.stop();
                activeOscillators.forEach(o => o.stop());
              } catch (e) {}
            }, 1100);
          } catch (e) {}
        }
      });
    }
  }

  public stopAmbience() {
    this.currentAmbienceSources.forEach(src => {
      try {
        src.stop();
      } catch (e) {
        console.error("Error stopping ambience loop source", e);
      }
    });
    this.currentAmbienceSources = [];
  }
}

export const audioEngine = new AudioEngine();
