let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  const Ctx = window.AudioContext;
  if (!Ctx) {
    return null;
  }
  if (!ctx) {
    ctx = new Ctx();
  }
  return ctx;
}

export function unlockAudio(): void {
  const audio = context();
  if (audio && audio.state === "suspended") {
    void audio.resume();
  }
}

export function blip(freq: number, dur: number, gain: number): void {
  const audio = context();
  if (!audio) {
    return;
  }
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = "square";
  osc.frequency.value = freq;
  osc.connect(amp);
  amp.connect(audio.destination);
  const now = audio.currentTime;
  amp.gain.setValueAtTime(gain, now);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.start(now);
  osc.stop(now + dur);
}
