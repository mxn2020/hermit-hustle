import { unlockAudio } from "../audio/tones";
import type { Dir } from "../sim/types";
import { emitHop, emitRestart, emitStart } from "./bus";

export function bindInput(): void {
  window.addEventListener("keydown", onKey);
  const pad = document.querySelector("#pad");
  if (pad instanceof HTMLElement) {
    pad.addEventListener("pointerdown", onPad);
  }
  const stage = document.querySelector("#stage");
  if (stage instanceof HTMLElement) {
    bindSwipe(stage);
  }
}

function onKey(event: KeyboardEvent): void {
  if (event.repeat) {
    return;
  }
  const dir = keyDir(event.key);
  if (dir) {
    event.preventDefault();
    tryHop(dir);
    return;
  }
  if ((event.key === "Enter" || event.key === " ") && isOpen("#ready")) {
    event.preventDefault();
    emitStart();
    return;
  }
  if (event.key === "Enter" && !canPlay()) {
    event.preventDefault();
    emitRestart();
  }
}

function onPad(event: PointerEvent): void {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  const dir = target.dataset.dir;
  if (!isDir(dir)) {
    return;
  }
  event.preventDefault();
  tryHop(dir);
}

function bindSwipe(stage: HTMLElement): void {
  let startX = 0;
  let startY = 0;
  let armed = false;
  stage.addEventListener("pointerdown", (event) => {
    armed = true;
    startX = event.clientX;
    startY = event.clientY;
  });
  stage.addEventListener("pointerup", (event) => {
    if (!armed) {
      return;
    }
    armed = false;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.hypot(dx, dy) < 28) {
      return;
    }
    if (Math.abs(dx) > Math.abs(dy)) {
      tryHop(dx > 0 ? "right" : "left");
      return;
    }
    tryHop(dy > 0 ? "down" : "up");
  });
  stage.addEventListener("pointercancel", () => {
    armed = false;
  });
}

function tryHop(dir: Dir): void {
  if (!canPlay()) {
    return;
  }
  unlockAudio();
  emitHop(dir);
}

function isOpen(sel: string): boolean {
  const panel = document.querySelector(sel);
  return panel instanceof HTMLElement && !panel.hidden;
}

function canPlay(): boolean {
  return !isOpen("#result") && !isOpen("#ready");
}

function keyDir(key: string): Dir | null {
  if (key === "ArrowUp" || key === "w" || key === "W") {
    return "up";
  }
  if (key === "ArrowDown" || key === "s" || key === "S") {
    return "down";
  }
  if (key === "ArrowLeft" || key === "a" || key === "A") {
    return "left";
  }
  if (key === "ArrowRight" || key === "d" || key === "D") {
    return "right";
  }
  return null;
}

function isDir(value: string | undefined): value is Dir {
  return value === "up" || value === "down" || value === "left" || value === "right";
}
