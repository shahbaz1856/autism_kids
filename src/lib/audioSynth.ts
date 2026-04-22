// Web Audio API synthesized calming sounds

let audioCtx: AudioContext | null = null;
const activeNodes: Map<string, { nodes: AudioNode[]; stop: () => void }> = new Map();

function getCtx() {
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function createWhiteNoise(ctx: AudioContext, gain: number): { source: AudioBufferSourceNode; gainNode: GainNode } {
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const gainNode = ctx.createGain();
  gainNode.gain.value = gain;
  source.connect(gainNode).connect(ctx.destination);
  return { source, gainNode };
}

function createBrownNoise(ctx: AudioContext, gain: number): { source: AudioBufferSourceNode; gainNode: GainNode } {
  const bufferSize = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = data[i];
    data[i] *= 3.5;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const gainNode = ctx.createGain();
  gainNode.gain.value = gain;
  source.connect(gainNode).connect(ctx.destination);
  return { source, gainNode };
}

// Rain: filtered white noise with random amplitude modulation
function playRain(ctx: AudioContext) {
  const { source, gainNode } = createWhiteNoise(ctx, 0.3);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 800;
  source.disconnect();
  source.connect(filter).connect(gainNode).connect(ctx.destination);
  
  // Add drops via subtle amplitude variation
  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.3;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.08;
  lfo.connect(lfoGain).connect(gainNode.gain);
  lfo.start();
  source.start();
  
  return { nodes: [source, lfo, filter, gainNode, lfoGain], stop: () => { source.stop(); lfo.stop(); } };
}

// Ocean: brown noise with slow volume oscillation
function playOcean(ctx: AudioContext) {
  const { source, gainNode } = createBrownNoise(ctx, 0.25);
  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.08; // slow waves
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.15;
  lfo.connect(lfoGain).connect(gainNode.gain);
  lfo.start();
  source.start();
  return { nodes: [source, lfo, gainNode, lfoGain], stop: () => { source.stop(); lfo.stop(); } };
}

// Birds: layered sine chirps at random intervals
function playBirds(ctx: AudioContext) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.15;
  masterGain.connect(ctx.destination);
  let running = true;
  
  function chirp() {
    if (!running) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const baseFreq = 1800 + Math.random() * 2000;
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.3, ctx.currentTime + 0.08);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, ctx.currentTime + 0.15);
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02);
    g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
    osc.connect(g).connect(masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
    setTimeout(chirp, 300 + Math.random() * 1500);
  }
  chirp();
  // Background ambient
  const { source } = createBrownNoise(ctx, 0.03);
  const bgFilter = ctx.createBiquadFilter();
  bgFilter.type = "lowpass";
  bgFilter.frequency.value = 400;
  source.disconnect();
  source.connect(bgFilter).connect(masterGain);
  source.start();
  
  return { nodes: [masterGain, source, bgFilter], stop: () => { running = false; source.stop(); } };
}

// Lullaby: gentle repeating melody with sine tones
function playLullaby(ctx: AudioContext) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.12;
  masterGain.connect(ctx.destination);
  let running = true;
  
  // Twinkle Twinkle melody in Hz
  const melody = [262, 262, 392, 392, 440, 440, 392, 0, 349, 349, 330, 330, 294, 294, 262, 0];
  let noteIdx = 0;
  
  function playNote() {
    if (!running) return;
    const freq = melody[noteIdx % melody.length];
    noteIdx++;
    if (freq > 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
      g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.45);
      osc.connect(g).connect(masterGain);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    }
    setTimeout(playNote, 500);
  }
  playNote();
  
  return { nodes: [masterGain], stop: () => { running = false; } };
}

// White noise
function playWhite(ctx: AudioContext) {
  const { source, gainNode } = createWhiteNoise(ctx, 0.15);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2000;
  source.disconnect();
  source.connect(filter).connect(gainNode);
  source.start();
  return { nodes: [source, filter, gainNode], stop: () => { source.stop(); } };
}

// Heartbeat: low frequency thumps
function playHeartbeat(ctx: AudioContext) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.25;
  masterGain.connect(ctx.destination);
  let running = true;
  
  function beat() {
    if (!running) return;
    // Double thump
    [0, 0.15].forEach(delay => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 55;
      g.gain.setValueAtTime(0, ctx.currentTime + delay);
      g.gain.linearRampToValueAtTime(0.6, ctx.currentTime + delay + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.15);
      osc.connect(g).connect(masterGain);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.2);
    });
    setTimeout(beat, 900);
  }
  beat();
  
  return { nodes: [masterGain], stop: () => { running = false; } };
}

export function startSound(id: string) {
  stopSound(id);
  const ctx = getCtx();
  const generators: Record<string, (ctx: AudioContext) => { nodes: AudioNode[]; stop: () => void }> = {
    rain: playRain,
    ocean: playOcean,
    birds: playBirds,
    lullaby: playLullaby,
    white: playWhite,
    heartbeat: playHeartbeat,
  };
  const gen = generators[id];
  if (gen) activeNodes.set(id, gen(ctx));
}

export function stopSound(id: string) {
  const entry = activeNodes.get(id);
  if (entry) {
    try { entry.stop(); } catch {}
    activeNodes.delete(id);
  }
}

export function stopAllSounds() {
  activeNodes.forEach((_, id) => stopSound(id));
}
