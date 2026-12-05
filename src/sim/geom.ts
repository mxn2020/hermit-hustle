export function wrap(value: number, span: number): number {
  return ((value % span) + span) % span;
}

export function circleDelta(a: number, b: number, span: number): number {
  const raw = wrap(a - b, span);
  if (raw > span / 2) {
    return raw - span;
  }
  return raw;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function laneCenterY(laneCount: number, laneH: number, lane: number): number {
  return (laneCount - 1 - lane) * laneH + laneH / 2;
}
