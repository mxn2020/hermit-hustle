import type { Dir } from "../sim/types";

type HopFn = (dir: Dir) => void;
type RestartFn = () => void;

let hopFn: HopFn | null = null;
let restartFn: RestartFn | null = null;

export function onHop(fn: HopFn): void {
  hopFn = fn;
}

export function emitHop(dir: Dir): void {
  if (hopFn) {
    hopFn(dir);
  }
}

export function onRestart(fn: RestartFn): void {
  restartFn = fn;
}

export function emitRestart(): void {
  if (restartFn) {
    restartFn();
  }
}

let startFn: RestartFn | null = null;

export function onStart(fn: RestartFn): void {
  startFn = fn;
}

export function emitStart(): void {
  if (startFn) {
    startFn();
  }
}
