// src/game/taxiAudio.js — every sound is generated with the Web Audio API (no audio files).
// Engine hum follows speed, plus horn, cash "ching", door, tyre skid, crash, countdown and optional light music.

export function createTaxiAudio() {
  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let engineOsc = null;
  let engineOsc2 = null;
  let engineFilter = null;
  let engineGain = null;
  let skidSrc = null;
  let skidGain = null;
  let musicTimer = null;
  let musicStep = 0;
  let enabled = true;
  let musicWanted = false;
  let engineActive = false;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return true;
    }
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return false;
    try {
      ctx = new AC();
    } catch {
      ctx = null;
      return false;
    }
    master = ctx.createGain();
    master.gain.value = enabled ? 0.6 : 0;
    master.connect(ctx.destination);

    // 1 s of white noise shared by skid / crash / door sounds.
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    buildEngine();
    buildSkid();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return true;
  }

  function buildEngine() {
    engineOsc = ctx.createOscillator();
    engineOsc.type = 'sawtooth';
    engineOsc.frequency.value = 58;
    engineOsc2 = ctx.createOscillator();
    engineOsc2.type = 'square';
    engineOsc2.frequency.value = 29;
    engineFilter = ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 320;
    engineFilter.Q.value = 1.2;
    engineGain = ctx.createGain();
    engineGain.gain.value = 0;
    const g2 = ctx.createGain();
    g2.gain.value = 0.45;
    engineOsc.connect(engineFilter);
    engineOsc2.connect(g2);
    g2.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(master);
    engineOsc.start();
    engineOsc2.start();
  }

  function buildSkid() {
    skidSrc = ctx.createBufferSource();
    skidSrc.buffer = noiseBuf;
    skidSrc.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1700;
    bp.Q.value = 1.8;
    skidGain = ctx.createGain();
    skidGain.gain.value = 0;
    skidSrc.connect(bp);
    bp.connect(skidGain);
    skidGain.connect(master);
    skidSrc.start();
  }

  function tone(type, freq, t0, dur, vol, endFreq, dest) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + Math.min(0.02, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest || master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function noise(t0, dur, vol, type, freq, q = 1) {
    if (!ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(master);
    src.start(t0, Math.random() * 0.5, dur + 0.05);
  }

  const api = {
    unlock() { return ensure(); },

    setEnabled(on) {
      enabled = !!on;
      if (ctx && master) master.gain.setTargetAtTime(enabled ? 0.6 : 0, ctx.currentTime, 0.03);
    },

    // Continuous engine note; call every frame while driving (active=false in menus).
    setEngine({ speed = 0, throttle = 0, boost = false, active = false }) {
      engineActive = active;
      if (!ctx || !engineGain) return;
      const now = ctx.currentTime;
      const sp = Math.min(30, Math.abs(speed));
      const base = 52 + sp * 8.5 + throttle * 14 + (boost ? 30 : 0);
      engineOsc.frequency.setTargetAtTime(base, now, 0.06);
      engineOsc2.frequency.setTargetAtTime(base * 0.5, now, 0.06);
      engineFilter.frequency.setTargetAtTime(260 + sp * 62 + throttle * 260, now, 0.08);
      const vol = active ? (0.035 + throttle * 0.045 + Math.min(0.05, sp * 0.0022) + (boost ? 0.03 : 0)) : 0;
      engineGain.gain.setTargetAtTime(enabled ? vol : 0, now, 0.08);
    },

    setSkid(amount) {
      if (!ctx || !skidGain) return;
      const a = Math.max(0, Math.min(1, amount));
      skidGain.gain.setTargetAtTime(enabled ? a * 0.16 : 0, ctx.currentTime, 0.05);
    },

    horn() {
      if (!enabled || !ensure()) return;
      const t = ctx.currentTime;
      tone('square', 415, t, 0.32, 0.16);
      tone('square', 523, t, 0.32, 0.13);
      tone('sawtooth', 207, t, 0.32, 0.06);
    },

    cash() {
      if (!enabled || !ensure()) return;
      const t = ctx.currentTime;
      // coin "ching": quick bright arpeggio + shimmer noise
      [1318.5, 1661.2, 1975.5, 2637].forEach((f, i) => {
        tone('triangle', f, t + i * 0.065, 0.22, 0.14);
        tone('sine', f * 2, t + i * 0.065, 0.12, 0.05);
      });
      noise(t, 0.12, 0.05, 'highpass', 5200);
    },

    door() {
      if (!enabled || !ensure()) return;
      const t = ctx.currentTime;
      noise(t, 0.09, 0.12, 'bandpass', 420, 1.4);
      tone('sine', 150, t, 0.14, 0.2, 62);
      noise(t + 0.13, 0.06, 0.07, 'highpass', 1800);
    },

    crash(power = 1) {
      if (!enabled || !ensure()) return;
      const t = ctx.currentTime;
      const p = Math.max(0.3, Math.min(1.5, power));
      noise(t, 0.28, 0.3 * p, 'lowpass', 1100);
      noise(t, 0.09, 0.16 * p, 'highpass', 3000);
      tone('sine', 110, t, 0.24, 0.32 * p, 42);
      tone('square', 70, t, 0.12, 0.1 * p, 40);
    },

    beep(freq = 620, dur = 0.12, vol = 0.12) {
      if (!enabled || !ensure()) return;
      tone('square', freq, ctx.currentTime, dur, vol);
    },

    countdown(final = false) {
      api.beep(final ? 980 : 560, final ? 0.32 : 0.13, 0.13);
    },

    combo(level = 2) {
      if (!enabled || !ensure()) return;
      const t = ctx.currentTime;
      const base = 660 * Math.pow(1.06, Math.min(8, Math.max(0, level)));
      tone('triangle', base, t, 0.16, 0.1);
      tone('triangle', base * 1.5, t + 0.07, 0.2, 0.09);
    },

    angry() {
      if (!enabled || !ensure()) return;
      const t = ctx.currentTime;
      tone('sawtooth', 240, t, 0.22, 0.1, 120);
      tone('sawtooth', 180, t + 0.18, 0.3, 0.1, 80);
    },

    // Optional light looping music (C-minor pentatonic arpeggio + soft bass).
    setMusic(on) {
      musicWanted = !!on && enabled;
      if (musicWanted && !ctx) ensure();
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      if (!musicWanted || !ctx) return;
      const notes = [261.6, 311.1, 392.0, 466.2, 523.3, 466.2, 392.0, 311.1];
      const bass = [65.4, 65.4, 77.8, 58.3];
      musicStep = 0;
      const tick = () => {
        if (!ctx || !enabled) return;
        const t = ctx.currentTime + 0.02;
        const i = musicStep % 8;
        const f = notes[i];
        tone('triangle', f, t, 0.26, 0.032, null, musicBus);
        if (i % 2 === 0) tone('sine', f * 2, t, 0.2, 0.012, null, musicBus);
        if (i % 2 === 0) tone('sine', bass[(i / 2) % 4], t, 0.42, 0.06, null, musicBus);
        musicStep += 1;
      };
      if (!musicBus) {
        musicBus = ctx.createGain();
        musicBus.gain.value = 0.85;
        musicBus.connect(master);
      }
      tick();
      musicTimer = setInterval(tick, 290);
    },

    isUnlocked() { return !!ctx; },

    dispose() {
      if (musicTimer) clearInterval(musicTimer);
      musicTimer = null;
      try {
        if (skidSrc) skidSrc.stop();
        if (engineOsc) engineOsc.stop();
        if (engineOsc2) engineOsc2.stop();
      } catch { /* already stopped */ }
      if (ctx) ctx.close().catch(() => {});
      ctx = null;
    },
  };

  let musicBus = null;
  return api;
}
