/* ==========================================================================
   The Elemental Deck — Elemental Audio Engine (audio.js)
   100% Web Audio API zero-dependency sound design:
   - Distinct Elemental Sound Signatures (unique transition chime per Element)
   - Gentle 3-Second Pre-Transition Warning Tap
   - Pure Organic Elemental Sound Effects / Environmental Ambiences:
       • Earth: Deep grounded cavern/forest rumble + subtle gravel/stone settling
       • Water: Flowing river/shoreline waves + subtle reverb-washed droplets
       • Fire: Warm hearth flame roar + realistic organic wood crackles & ember pops
       • Air: Swirling stereo wind gusts & open-sky breeze swells
       • Aether: Vast quiet space ambience + subtle ethereal room shimmer
   - Fusion/Partner dual-element blending & smooth ~1.5s crossfading
   - Ready for custom Suno MP3 drop-in via ./audio/tracks.json ("enabled": true)
   ========================================================================== */

(() => {
  'use strict';

  const ELEMENT_NAMES = ['Earth', 'Water', 'Fire', 'Air', 'Aether'];

  class ElementalAudioEngine {
    constructor() {
      this.ctx = null;
      this.chimeEnabled = true;
      this.soundtrackEnabled = false;
      this.soundtrackVolume = 0.55;
      this.customBpm = null;

      this.primaryElement = 'Earth';
      this.secondaryElement = null;

      // Master buses & studio FX
      this.soundtrackMaster = null;
      this.reverbInput = null;
      this.layers = {};
      this.pinkNoiseBuffer = null;
      this.brownNoiseBuffer = null;
      this.whiteNoiseBuffer = null;

      // Organic sound-effect event scheduler (crackles, droplets, gusts, earth settling)
      this.sfxTimerId = null;
      this.suspendTimerId = null;
      this.lastChimeEndAt = 0;

      // Optional custom MP3 drop-in manifest + cache (for Suno tracks later)
      this.customManifestState = 'unknown';
      this.manifestPromise = null;
      this.customTrackUrls = {};
      this.customTracks = {};
      ELEMENT_NAMES.forEach((name) => {
        this.customTracks[name] = { status: 'unknown', audio: null, source: null, gain: null };
      });
    }

    ensureContext() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!this.ctx) {
          this.ctx = new AudioCtx();
        }
        if (this.suspendTimerId !== null) {
          clearTimeout(this.suspendTimerId);
          this.suspendTimerId = null;
        }
        if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch {
        return null;
      }
    }

    async readyContext() {
      const ctx = this.ensureContext();
      if (!ctx) return null;
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        try {
          await ctx.resume();
        } catch {
          return null;
        }
      }
      return ctx.state === 'running' ? ctx : null;
    }

    setChimeEnabled(enabled) {
      this.chimeEnabled = Boolean(enabled);
    }

    setCustomBpm(bpm) {
      this.customBpm = bpm ? Math.max(55, Math.min(180, Math.round(bpm))) : null;
    }

    setBpm(bpm) {
      this.setCustomBpm(bpm);
    }

    setSoundtrackVolume(vol) {
      this.soundtrackVolume = Math.max(0, Math.min(1, Number(vol)));
      if (this.soundtrackMaster && this.ctx) {
        const now = this.ctx.currentTime;
        this.soundtrackMaster.gain.cancelScheduledValues(now);
        this.soundtrackMaster.gain.setTargetAtTime(
          this.soundtrackEnabled ? this.soundtrackVolume * 0.85 : 0.0001,
          now,
          0.12
        );
      }
    }

    // ------------------------------------------------------------------------
    // 1. Elemental Sound Signatures (Unique Transition Chime per Element)
    // ------------------------------------------------------------------------
    async playElementChime(elementName = 'Earth', volumeScale = 1) {
      if (!this.chimeEnabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;
      this.lastChimeEndAt = Math.max(this.lastChimeEndAt, Date.now() + 2600);

      const now = ctx.currentTime;
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.connect(master);
      master.connect(ctx.destination);

      const profiles = {
        Earth: {
          peak: 0.3 * volumeScale,
          attack: 0.04,
          decay: 2.3,
          filterStart: 950,
          filterEnd: 320,
          partials: [
            { freq: 196.0, gain: 0.85, decay: 2.2, type: 'sine' },
            { freq: 197.4, gain: 0.45, decay: 2.0, type: 'sine' },
            { freq: 293.66, gain: 0.32, decay: 1.6, type: 'triangle' },
            { freq: 392.0, gain: 0.14, decay: 1.1, type: 'sine' }
          ]
        },
        Water: {
          peak: 0.24 * volumeScale,
          attack: 0.05,
          decay: 2.4,
          filterStart: 1800,
          filterEnd: 620,
          partials: [
            { freq: 293.66, gain: 0.62, decay: 2.3, type: 'sine', glideTo: 329.63 },
            { freq: 440.0, gain: 0.48, decay: 2.1, type: 'sine', glideTo: 443.0 },
            { freq: 659.25, gain: 0.24, decay: 1.6, type: 'sine' },
            { freq: 880.0, gain: 0.1, decay: 1.3, type: 'sine' }
          ]
        },
        Fire: {
          peak: 0.25 * volumeScale,
          attack: 0.008,
          decay: 1.35,
          filterStart: 3200,
          filterEnd: 1100,
          partials: [
            { freq: 587.33, gain: 0.72, decay: 1.15, type: 'triangle' },
            { freq: 880.0, gain: 0.42, decay: 0.85, type: 'sine' },
            { freq: 1174.66, gain: 0.24, decay: 0.55, type: 'sine' },
            { freq: 1760.0, gain: 0.1, decay: 0.35, type: 'sine' }
          ]
        },
        Air: {
          peak: 0.2 * volumeScale,
          attack: 0.025,
          decay: 2.0,
          filterStart: 3800,
          filterEnd: 1600,
          partials: [
            { freq: 659.25, gain: 0.58, decay: 1.85, type: 'sine' },
            { freq: 987.77, gain: 0.36, decay: 1.55, type: 'sine' },
            { freq: 1318.51, gain: 0.2, decay: 1.25, type: 'sine' },
            { freq: 1479.98, gain: 0.12, decay: 1.0, type: 'sine' }
          ]
        },
        Aether: {
          peak: 0.24 * volumeScale,
          attack: 0.08,
          decay: 2.6,
          filterStart: 1900,
          filterEnd: 740,
          partials: [
            { freq: 261.63, gain: 0.65, decay: 2.5, type: 'sine' },
            { freq: 392.0, gain: 0.52, decay: 2.4, type: 'sine' },
            { freq: 523.25, gain: 0.3, decay: 2.0, type: 'sine' },
            { freq: 783.99, gain: 0.14, decay: 1.6, type: 'sine' }
          ]
        }
      };

      const prof = profiles[elementName] || profiles.Earth;

      filter.frequency.setValueAtTime(prof.filterStart, now);
      filter.frequency.exponentialRampToValueAtTime(prof.filterEnd, now + prof.decay);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(prof.peak, now + prof.attack);
      master.gain.exponentialRampToValueAtTime(0.0001, now + prof.decay);

      prof.partials.forEach((p) => {
        const osc = ctx.createOscillator();
        const pGain = ctx.createGain();

        osc.type = p.type || 'sine';
        osc.frequency.setValueAtTime(p.freq, now);
        if (p.glideTo) {
          osc.frequency.exponentialRampToValueAtTime(p.glideTo, now + p.decay * 0.45);
        } else {
          osc.frequency.exponentialRampToValueAtTime(p.freq * 0.996, now + p.decay);
        }

        pGain.gain.setValueAtTime(0.0001, now);
        pGain.gain.linearRampToValueAtTime(p.gain, now + prof.attack);
        pGain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

        osc.connect(pGain);
        pGain.connect(filter);

        osc.start(now);
        osc.stop(now + p.decay + 0.08);
      });
    }

    // ------------------------------------------------------------------------
    // 1b. Tactile Manual Draw Accent (Silk Card Shift + Soft Elemental Resonance)
    // ------------------------------------------------------------------------
    async playDrawAccent(elementName = 'Earth') {
      if (!this.chimeEnabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;
      this.createNoiseBuffers(ctx);
      this.lastChimeEndAt = Math.max(this.lastChimeEndAt, Date.now() + 1800);

      const now = ctx.currentTime;

      // Subtle silk/parchment card brush
      const brushSrc = ctx.createBufferSource();
      brushSrc.buffer = this.pinkNoiseBuffer;
      const brushFilter = ctx.createBiquadFilter();
      brushFilter.type = 'bandpass';
      brushFilter.frequency.setValueAtTime(900, now);
      brushFilter.frequency.exponentialRampToValueAtTime(2200, now + 0.09);
      brushFilter.Q.value = 1.4;

      const brushGain = ctx.createGain();
      brushGain.gain.setValueAtTime(0.0001, now);
      brushGain.gain.linearRampToValueAtTime(0.11, now + 0.025);
      brushGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      brushSrc.connect(brushFilter);
      brushFilter.connect(brushGain);
      brushGain.connect(ctx.destination);
      brushSrc.start(now, Math.random() * 2.5, 0.18);

      // Gentle elemental chime resonance
      this.playElementChime(elementName, 0.42);
    }

    // ------------------------------------------------------------------------
    // 2. Gentle 3-Second Pre-Transition Warning Tap
    // ------------------------------------------------------------------------
    async playWarningPreCue() {
      if (!this.chimeEnabled) return;
      const ctx = await this.readyContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const taps = [
        { offset: 0, freq: 296 },
        { offset: 0.16, freq: 332 }
      ];

      taps.forEach(({ offset, freq }) => {
        const start = now + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.96, start + 0.22);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.3);
      });
    }

    // ------------------------------------------------------------------------
    // 3. Organic Noise Buffers & Stereo Ambient Space Reverb
    // ------------------------------------------------------------------------
    createNoiseBuffers(ctx) {
      if (this.pinkNoiseBuffer && this.brownNoiseBuffer && this.whiteNoiseBuffer) return;

      const length = ctx.sampleRate * 5;
      const pink = ctx.createBuffer(2, length, ctx.sampleRate);
      const brown = ctx.createBuffer(2, length, ctx.sampleRate);
      const white = ctx.createBuffer(2, length, ctx.sampleRate);

      for (let ch = 0; ch < 2; ch++) {
        const pData = pink.getChannelData(ch);
        const bData = brown.getChannelData(ch);
        const wData = white.getChannelData(ch);

        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        let lastBrown = 0;

        for (let i = 0; i < length; i++) {
          const w = Math.random() * 2 - 1;
          wData[i] = w * 0.35;

          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.06;
          b6 = w * 0.115926;

          lastBrown = (lastBrown + 0.024 * w) / 1.024;
          bData[i] = lastBrown * 2.4;
        }
      }

      this.pinkNoiseBuffer = pink;
      this.brownNoiseBuffer = brown;
      this.whiteNoiseBuffer = white;
    }

    createSpaceReverbBuffer(ctx, durationSec = 3.2) {
      const length = Math.floor(ctx.sampleRate * durationSec);
      const impulse = ctx.createBuffer(2, length, ctx.sampleRate);

      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < length; i++) {
          const t = i / length;
          const env = Math.min(1, i / (ctx.sampleRate * 0.02)) * Math.pow(1 - t, 2.8);
          const raw = Math.random() * 2 - 1;
          lp = lp * 0.62 + raw * 0.38;
          data[i] = lp * env * 0.5;
        }
      }
      return impulse;
    }

    // ------------------------------------------------------------------------
    // 4. Continuous Elemental Sound-Effect Beds (Zero Clashing Melodies)
    // ------------------------------------------------------------------------
    initSoundscapeGraph() {
      const ctx = this.ensureContext();
      if (!ctx || this.soundtrackMaster) return;

      this.createNoiseBuffers(ctx);

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.25;

      this.soundtrackMaster = ctx.createGain();
      this.soundtrackMaster.gain.setValueAtTime(0.0001, ctx.currentTime);
      this.soundtrackMaster.connect(compressor);
      compressor.connect(ctx.destination);

      // Shared Ambient Space Reverb for Water Droplets, Earth Cavern & Aether Air
      this.reverbInput = ctx.createGain();
      const convolver = ctx.createConvolver();
      convolver.buffer = this.createSpaceReverbBuffer(ctx, 3.2);
      const revFilter = ctx.createBiquadFilter();
      revFilter.type = 'highpass';
      revFilter.frequency.value = 160;
      const revReturn = ctx.createGain();
      revReturn.gain.value = 0.58;

      this.reverbInput.connect(convolver);
      convolver.connect(revFilter);
      revFilter.connect(revReturn);
      revReturn.connect(this.soundtrackMaster);

      ELEMENT_NAMES.forEach((name) => {
        const layerGain = ctx.createGain();
        layerGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        layerGain.connect(this.soundtrackMaster);

        const sfxReverbGain = ctx.createGain();
        sfxReverbGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        sfxReverbGain.connect(this.reverbInput);

        const nodes = [];

        if (name === 'Earth') {
          // Deep grounded tectonic / canyon floor rumble + slow subterranean breath
          const rumbleSrc = ctx.createBufferSource();
          rumbleSrc.buffer = this.brownNoiseBuffer;
          rumbleSrc.loop = true;

          const rumbleLp = ctx.createBiquadFilter();
          rumbleLp.type = 'lowpass';
          rumbleLp.frequency.value = 145;
          rumbleLp.Q.value = 1.4;

          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 0.08;
          lfoGain.gain.value = 55;
          lfo.connect(lfoGain);
          lfoGain.connect(rumbleLp.frequency);
          lfo.start();

          const rumbleGain = ctx.createGain();
          rumbleGain.gain.value = 0.68;

          rumbleSrc.connect(rumbleLp);
          rumbleLp.connect(rumbleGain);
          rumbleGain.connect(layerGain);
          rumbleSrc.start();

          // Subtle dry earth / forest-floor rustle layer
          const rustleSrc = ctx.createBufferSource();
          rustleSrc.buffer = this.pinkNoiseBuffer;
          rustleSrc.loop = true;

          const rustleBp = ctx.createBiquadFilter();
          rustleBp.type = 'bandpass';
          rustleBp.frequency.value = 420;
          rustleBp.Q.value = 1.1;

          const rustleGain = ctx.createGain();
          rustleGain.gain.value = 0.16;

          rustleSrc.connect(rustleBp);
          rustleBp.connect(rustleGain);
          rustleGain.connect(layerGain);
          rustleSrc.start(0, 1.2);

          nodes.push(rumbleSrc, rumbleLp, lfo, lfoGain, rumbleGain, rustleSrc, rustleBp, rustleGain);
        } else if (name === 'Water') {
          // Layer 1: Gentle rolling shoreline / river current swell
          const waveSrc = ctx.createBufferSource();
          waveSrc.buffer = this.brownNoiseBuffer;
          waveSrc.loop = true;

          const waveBp = ctx.createBiquadFilter();
          waveBp.type = 'bandpass';
          waveBp.frequency.value = 340;
          waveBp.Q.value = 0.7;

          const waveLfo = ctx.createOscillator();
          const waveLfoGain = ctx.createGain();
          waveLfo.frequency.value = 0.11; // ~9s gentle tidal wave cycle
          waveLfoGain.gain.value = 190;
          waveLfo.connect(waveLfoGain);
          waveLfoGain.connect(waveBp.frequency);
          waveLfo.start();

          const waveAmpLfo = ctx.createOscillator();
          const waveAmpMod = ctx.createGain();
          waveAmpLfo.frequency.value = 0.11;
          waveAmpMod.gain.value = 0.16;
          const waveGain = ctx.createGain();
          waveGain.gain.value = 0.48;
          waveAmpLfo.connect(waveAmpMod);
          waveAmpMod.connect(waveGain.gain);
          waveAmpLfo.start();

          waveSrc.connect(waveBp);
          waveBp.connect(waveGain);
          waveGain.connect(layerGain);
          waveSrc.start();

          // Layer 2: Babbling stream / surface water sparkle
          const brookSrc = ctx.createBufferSource();
          brookSrc.buffer = this.pinkNoiseBuffer;
          brookSrc.loop = true;

          const brookBp = ctx.createBiquadFilter();
          brookBp.type = 'bandpass';
          brookBp.frequency.value = 1350;
          brookBp.Q.value = 1.3;

          const brookLfo = ctx.createOscillator();
          const brookLfoGain = ctx.createGain();
          brookLfo.frequency.value = 0.23;
          brookLfoGain.gain.value = 540;
          brookLfo.connect(brookLfoGain);
          brookLfoGain.connect(brookBp.frequency);
          brookLfo.start();

          const brookGain = ctx.createGain();
          brookGain.gain.value = 0.3;

          brookSrc.connect(brookBp);
          brookBp.connect(brookGain);
          brookGain.connect(layerGain);
          brookSrc.start(0, 1.8);

          nodes.push(
            waveSrc, waveBp, waveLfo, waveLfoGain, waveAmpLfo, waveAmpMod, waveGain,
            brookSrc, brookBp, brookLfo, brookLfoGain, brookGain
          );
        } else if (name === 'Fire') {
          // Warm hearth flame roar with organic flickering modulation
          const flameSrc = ctx.createBufferSource();
          flameSrc.buffer = this.brownNoiseBuffer;
          flameSrc.loop = true;

          const flameBp = ctx.createBiquadFilter();
          flameBp.type = 'bandpass';
          flameBp.frequency.value = 220;
          flameBp.Q.value = 0.65;

          const flickerLfo = ctx.createOscillator();
          const flickerGain = ctx.createGain();
          flickerLfo.frequency.value = 2.6;
          flickerGain.gain.value = 65;
          flickerLfo.connect(flickerGain);
          flickerGain.connect(flameBp.frequency);
          flickerLfo.start();

          const flameGain = ctx.createGain();
          flameGain.gain.value = 0.56;

          flameSrc.connect(flameBp);
          flameBp.connect(flameGain);
          flameGain.connect(layerGain);
          flameSrc.start();

          // Soft mid-band ember hiss bed
          const hissSrc = ctx.createBufferSource();
          hissSrc.buffer = this.pinkNoiseBuffer;
          hissSrc.loop = true;

          const hissBp = ctx.createBiquadFilter();
          hissBp.type = 'bandpass';
          hissBp.frequency.value = 920;
          hissBp.Q.value = 0.9;

          const hissGain = ctx.createGain();
          hissGain.gain.value = 0.14;

          hissSrc.connect(hissBp);
          hissBp.connect(hissGain);
          hissGain.connect(layerGain);
          hissSrc.start(0, 2.3);

          nodes.push(flameSrc, flameBp, flickerLfo, flickerGain, flameGain, hissSrc, hissBp, hissGain);
        } else if (name === 'Air') {
          // Two asynchronous swirling wind-gust bands across open space
          const windLowSrc = ctx.createBufferSource();
          windLowSrc.buffer = this.pinkNoiseBuffer;
          windLowSrc.loop = true;

          const windLowBp = ctx.createBiquadFilter();
          windLowBp.type = 'bandpass';
          windLowBp.frequency.value = 620;
          windLowBp.Q.value = 2.6;

          const windLfo1 = ctx.createOscillator();
          const windLfo1Gain = ctx.createGain();
          windLfo1.frequency.value = 0.085;
          windLfo1Gain.gain.value = 340;
          windLfo1.connect(windLfo1Gain);
          windLfo1Gain.connect(windLowBp.frequency);
          windLfo1.start();

          const windLowGain = ctx.createGain();
          windLowGain.gain.value = 0.42;

          windLowSrc.connect(windLowBp);
          windLowBp.connect(windLowGain);
          windLowGain.connect(layerGain);
          windLowSrc.start();

          // High whistling air / open-sky breeze
          const windHighSrc = ctx.createBufferSource();
          windHighSrc.buffer = this.pinkNoiseBuffer;
          windHighSrc.loop = true;

          const windHighBp = ctx.createBiquadFilter();
          windHighBp.type = 'bandpass';
          windHighBp.frequency.value = 1750;
          windHighBp.Q.value = 2.2;

          const windLfo2 = ctx.createOscillator();
          const windLfo2Gain = ctx.createGain();
          windLfo2.frequency.value = 0.13;
          windLfo2Gain.gain.value = 680;
          windLfo2.connect(windLfo2Gain);
          windLfo2Gain.connect(windHighBp.frequency);
          windLfo2.start();

          const windHighGain = ctx.createGain();
          windHighGain.gain.value = 0.22;

          windHighSrc.connect(windHighBp);
          windHighBp.connect(windHighGain);
          windHighGain.connect(layerGain);
          windHighSrc.start(0, 2.7);

          nodes.push(
            windLowSrc, windLowBp, windLfo1, windLfo1Gain, windLowGain,
            windHighSrc, windHighBp, windLfo2, windLfo2Gain, windHighGain
          );
        } else if (name === 'Aether') {
          // Vast quiet room-air stillness + barely-there ethereal cosmic breath
          const spaceSrc = ctx.createBufferSource();
          spaceSrc.buffer = this.pinkNoiseBuffer;
          spaceSrc.loop = true;

          const spaceBp = ctx.createBiquadFilter();
          spaceBp.type = 'bandpass';
          spaceBp.frequency.value = 520;
          spaceBp.Q.value = 0.55;

          const spaceGain = ctx.createGain();
          spaceGain.gain.value = 0.18;

          spaceSrc.connect(spaceBp);
          spaceBp.connect(spaceGain);
          spaceGain.connect(layerGain);
          spaceSrc.start();

          // Whisper-quiet harmonic stillness breath (no melody, pure spatial air)
          const breathFilter = ctx.createBiquadFilter();
          breathFilter.type = 'lowpass';
          breathFilter.frequency.value = 680;
          const breathGain = ctx.createGain();
          breathGain.gain.value = 0.22;

          const breathLfo = ctx.createOscillator();
          const breathLfoDepth = ctx.createGain();
          breathLfo.frequency.value = 0.065; // ~15s expansive breath cycle
          breathLfoDepth.gain.value = 0.09;
          breathLfo.connect(breathLfoDepth);
          breathLfoDepth.connect(breathGain.gain);
          breathLfo.start();

          [216.0, 217.1, 324.0].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            g.gain.value = idx === 2 ? 0.12 : 0.18;
            osc.connect(g);
            g.connect(breathFilter);
            osc.start();
            nodes.push(osc, g);
          });

          breathFilter.connect(breathGain);
          breathGain.connect(layerGain);
          nodes.push(spaceSrc, spaceBp, spaceGain, breathFilter, breathGain, breathLfo, breathLfoDepth);
        }

        this.layers[name] = { gain: layerGain, sfxReverb: sfxReverbGain, nodes };
      });
    }

    // ------------------------------------------------------------------------
    // 5. Organic One-Shot Environmental Detail SFX (Crackles, Droplets, Gusts)
    // ------------------------------------------------------------------------
    triggerSfxDetail(elementName, weight) {
      if (!this.ctx || !this.soundtrackMaster || weight <= 0.05) return;
      if (this.customTracks[elementName]?.status === 'ready') return;
      const layer = this.layers[elementName];
      if (!layer) return;

      const ctx = this.ctx;
      const now = ctx.currentTime + Math.random() * 0.18;

      if (elementName === 'Fire') {
        // Organic campfire wood crackles & pops (multiple micro-bursts at irregular timing)
        const crackleCount = Math.random() < 0.65 ? 2 : 1;
        for (let i = 0; i < crackleCount; i++) {
          if (Math.random() > 0.72) continue;
          const t = now + i * (0.04 + Math.random() * 0.16);
          const isPop = Math.random() < 0.28;

          const src = ctx.createBufferSource();
          src.buffer = this.whiteNoiseBuffer;
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = isPop ? 1100 + Math.random() * 900 : 2800 + Math.random() * 3400;
          filter.Q.value = isPop ? 3.5 : 1.8;

          const g = ctx.createGain();
          const dur = isPop ? 0.028 : 0.014;
          const amp = (isPop ? 0.42 : 0.26) * (0.6 + Math.random() * 0.5);

          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(amp, t + 0.002);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

          src.connect(filter);
          filter.connect(g);
          g.connect(layer.gain);
          src.start(t, Math.random() * 3.5, dur + 0.01);
        }
      } else if (elementName === 'Water') {
        // Delicate organic water droplets & soft surface ripples
        if (Math.random() < 0.48) {
          const baseFreq = 580 + Math.random() * 680;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq, now);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.45 + Math.random() * 0.4), now + 0.055);

          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.085, now + 0.007);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

          osc.connect(g);
          g.connect(layer.sfxReverb);
          g.connect(layer.gain);
          osc.start(now);
          osc.stop(now + 0.11);
        }
      } else if (elementName === 'Earth') {
        // Occasional subtle deep stone settling / muted gravel shift
        if (Math.random() < 0.22) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(68 + Math.random() * 20, now);
          osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);

          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.2, now + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

          osc.connect(g);
          g.connect(layer.gain);
          osc.start(now);
          osc.stop(now + 0.4);
        }
      } else if (elementName === 'Air') {
        // Soft passing wind gust swell
        if (Math.random() < 0.24) {
          const src = ctx.createBufferSource();
          src.buffer = this.pinkNoiseBuffer;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(520, now);
          bp.frequency.exponentialRampToValueAtTime(1450 + Math.random() * 600, now + 0.75);
          bp.frequency.exponentialRampToValueAtTime(480, now + 1.8);
          bp.Q.value = 3.2;

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.24, now + 0.65);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

          src.connect(bp);
          bp.connect(g);
          g.connect(layer.sfxReverb);
          g.connect(layer.gain);
          src.start(now, Math.random() * 2.5, 1.95);
        }
      } else if (elementName === 'Aether') {
        // Very rare distant crystalline space shimmer
        if (Math.random() < 0.14) {
          const freqs = [648.0, 864.0, 972.0, 1296.0];
          const f = freqs[Math.floor(Math.random() * freqs.length)];
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);

          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.04, now + 0.35);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

          osc.connect(g);
          g.connect(layer.sfxReverb);
          osc.start(now);
          osc.stop(now + 2.5);
        }
      }
    }

    startSfxLoop() {
      this.stopSfxLoop();
      if (!this.soundtrackEnabled) return;

      this.sfxTimerId = setInterval(() => {
        if (!this.soundtrackEnabled || !this.ctx || this.ctx.state !== 'running') return;
        const hasSecondary =
          this.secondaryElement && this.secondaryElement !== this.primaryElement;
        const primaryWeight = hasSecondary ? 0.72 : 1.0;
        const secondaryWeight = hasSecondary ? 0.44 : 0;

        this.triggerSfxDetail(this.primaryElement, primaryWeight);
        if (hasSecondary) {
          this.triggerSfxDetail(this.secondaryElement, secondaryWeight);
        }
      }, 280);
    }

    stopSfxLoop() {
      if (this.sfxTimerId !== null) {
        clearInterval(this.sfxTimerId);
        this.sfxTimerId = null;
      }
    }

    // ------------------------------------------------------------------------
    // 6. Custom Suno MP3 Drop-In Manifest (Zero-404 Safe) & Layer Crossfading
    // ------------------------------------------------------------------------
    async loadCustomManifest() {
      if (this.manifestPromise) return this.manifestPromise;
      this.customManifestState = 'loading';
      this.manifestPromise = (async () => {
        try {
          const res = await fetch('./audio/tracks.json');
          if (!res.ok) {
            this.customManifestState = 'disabled';
            return;
          }
          const data = await res.json();
          if (data && data.enabled && data.tracks) {
            this.customTrackUrls = data.tracks;
            this.customManifestState = 'loaded';
          } else {
            this.customManifestState = 'disabled';
          }
        } catch {
          this.customManifestState = 'disabled';
        }
      })();
      return this.manifestPromise;
    }

    async checkCustomMp3(elementName) {
      await this.loadCustomManifest();
      if (this.customManifestState !== 'loaded') return;

      const slot = this.customTracks[elementName];
      const url = this.customTrackUrls[elementName];
      if (!slot || slot.status !== 'unknown' || !url) return;
      slot.status = 'checking';

      try {
        const res = await fetch(url, { method: 'HEAD' });
        if (!res.ok) {
          slot.status = 'none';
          return;
        }
        const ctx = this.ensureContext();
        if (!ctx || !this.soundtrackMaster) {
          slot.status = 'none';
          return;
        }
        const audioEl = new Audio();
        audioEl.crossOrigin = 'anonymous';
        audioEl.loop = true;
        audioEl.src = url;
        audioEl.addEventListener('error', () => {
          slot.status = 'none';
          this.applyElementMix();
        });
        const source = ctx.createMediaElementSource(audioEl);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        source.connect(gain);
        gain.connect(this.soundtrackMaster);

        slot.status = 'ready';
        slot.audio = audioEl;
        slot.source = source;
        slot.gain = gain;
        this.applyElementMix();
      } catch {
        slot.status = 'none';
      }
    }

    applyElementMix() {
      if (!this.ctx || !this.soundtrackMaster) return;
      const now = this.ctx.currentTime;
      const fadeTau = 0.55;

      const hasSecondary =
        this.secondaryElement && this.secondaryElement !== this.primaryElement;

      ELEMENT_NAMES.forEach((name) => {
        let targetWeight = 0.0001;
        if (this.soundtrackEnabled) {
          if (name === this.primaryElement) {
            targetWeight = hasSecondary ? 0.72 : 1.0;
          } else if (hasSecondary && name === this.secondaryElement) {
            targetWeight = 0.44;
          }
        }

        const custom = this.customTracks[name];
        const synthLayer = this.layers[name];

        if (custom && custom.status === 'ready') {
          if (synthLayer) {
            synthLayer.gain.gain.setTargetAtTime(0.0001, now, 0.25);
            synthLayer.sfxReverb.gain.setTargetAtTime(0.0001, now, 0.25);
          }
          custom.gain.gain.setTargetAtTime(targetWeight, now, fadeTau);
          if (targetWeight > 0.01 && custom.audio.paused) {
            custom.audio.play().catch(() => {
              custom.status = 'none';
              this.applyElementMix();
            });
          } else if (targetWeight <= 0.01 && !custom.audio.paused) {
            setTimeout(() => {
              if (
                !this.soundtrackEnabled ||
                (this.primaryElement !== name && this.secondaryElement !== name)
              ) {
                custom.audio.pause();
              }
            }, 1400);
          }
        } else if (synthLayer) {
          synthLayer.gain.gain.setTargetAtTime(targetWeight, now, fadeTau);
          synthLayer.sfxReverb.gain.setTargetAtTime(targetWeight, now, fadeTau);
        }
      });
    }

    setActiveElements(primaryName, secondaryName = null) {
      this.primaryElement = primaryName;
      this.secondaryElement = secondaryName;

      if (this.soundtrackEnabled) {
        this.checkCustomMp3(primaryName);
        if (secondaryName) this.checkCustomMp3(secondaryName);
        this.applyElementMix();
      }
    }

    setSoundtrackEnabled(enabled) {
      this.soundtrackEnabled = Boolean(enabled);
      if (this.suspendTimerId !== null) {
        clearTimeout(this.suspendTimerId);
        this.suspendTimerId = null;
      }
      if (this.soundtrackEnabled) {
        const ctx = this.ensureContext();
        if (!ctx) return;
        this.initSoundscapeGraph();
        this.checkCustomMp3(this.primaryElement);
        if (this.secondaryElement) this.checkCustomMp3(this.secondaryElement);

        const now = ctx.currentTime;
        this.soundtrackMaster.gain.cancelScheduledValues(now);
        this.soundtrackMaster.gain.setTargetAtTime(this.soundtrackVolume * 0.85, now, 0.35);
        this.applyElementMix();
        this.startSfxLoop();
      } else {
        this.stopSfxLoop();
        if (this.soundtrackMaster && this.ctx) {
          const now = this.ctx.currentTime;
          this.soundtrackMaster.gain.cancelScheduledValues(now);
          this.soundtrackMaster.gain.setTargetAtTime(0.0001, now, 0.18);
          this.suspendTimerId = setTimeout(() => {
            this.suspendTimerId = null;
            if (
              !this.soundtrackEnabled &&
              this.ctx &&
              this.ctx.state === 'running' &&
              Date.now() > this.lastChimeEndAt
            ) {
              this.ctx.suspend().catch(() => {});
            }
          }, 900);
        }
        this.applyElementMix();
      }
    }

    stopAllAudio() {
      this.soundtrackEnabled = false;
      this.stopSfxLoop();
      if (this.suspendTimerId !== null) {
        clearTimeout(this.suspendTimerId);
        this.suspendTimerId = null;
      }
      ELEMENT_NAMES.forEach((name) => {
        const custom = this.customTracks[name];
        if (custom && custom.audio) {
          try {
            custom.audio.pause();
          } catch (_) {}
        }
      });
      if (this.soundtrackMaster && this.ctx) {
        try {
          const now = this.ctx.currentTime;
          this.soundtrackMaster.gain.cancelScheduledValues(now);
          this.soundtrackMaster.gain.setValueAtTime(0.0001, now);
        } catch (_) {}
      }
      if (this.ctx) {
        try {
          this.ctx.suspend().catch(() => {});
        } catch (_) {}
      }
    }
  }

  window.ElementalAudio = new ElementalAudioEngine();
})();
