let ctx: AudioContext | null = null;
let muted = localStorage.getItem("hermit-hustle-mute") === "1";

export function isMuted(): boolean {
  return muted;
}

export function toggleMute(): boolean {
  muted = !muted;
  localStorage.setItem("hermit-hustle-mute", muted ? "1" : "0");
  return muted;
}

export function suspendAudio(): void {
  if (ctx && ctx.state === "running") {
    void ctx.suspend();
  }
}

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
  if (muted || !audio) {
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
