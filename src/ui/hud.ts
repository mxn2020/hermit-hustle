import { texts } from "../sim/config";
import type { World } from "../sim/types";
import { game } from "../sim/config";
import { isMuted, toggleMute } from "../audio/tones";
import { emitRestart, emitStart } from "./bus";

export function mountHud(): void {
  setText("#title", texts.title);
  setText("#hint", texts.hint);
  setText("#ready-title", texts.title);
  setText("#start", texts.start);
  const steps = document.querySelector("#steps");
  for (const line of [texts.step1, texts.step2, texts.step3]) {
    const li = document.createElement("li");
    li.textContent = line;
    steps?.append(li);
  }
  document.querySelector("#start")?.addEventListener("click", () => emitStart());
  const mute = document.querySelector("#mute");
  if (mute instanceof HTMLButtonElement) {
    const paint = (): void => { mute.textContent = isMuted() ? "\u{1F507}" : "\u{1F50A}"; };
    mute.addEventListener("click", () => { toggleMute(); paint(); });
    paint();
  }
  setText("#again", texts.again);
  setText("#result-title", texts.over);
  const again = document.querySelector("#again");
  if (again instanceof HTMLButtonElement) {
    again.addEventListener("click", () => emitRestart());
  }
}

export function paintHud(world: World): void {
  setText("#score", `${texts.score} ${world.player.score}`);
  setText("#lives", `${texts.lives} ${world.player.lives}`);
  const pips = "\u25CF".repeat(world.player.size) + "\u25CB".repeat(game.maxSize - world.player.size);
  setText("#size", `${texts.size} ${pips}`);
  const ready = document.querySelector("#ready");
  if (ready instanceof HTMLElement) {
    ready.hidden = world.player.phase !== "ready";
  }
  const hint = document.querySelector("#hint");
  if (hint instanceof HTMLElement) {
    hint.classList.toggle("quiet", world.player.phase !== "play" || world.playTime > 5);
  }
  setText("#best", `${texts.best} ${world.best}`);
  const toast = document.querySelector("#toast");
  if (!(toast instanceof HTMLElement)) {
    return;
  }
  const show = world.messageT > 0 && world.message.length > 0;
  toast.hidden = !show;
  toast.textContent = world.message;
}

export function showResult(world: World, newBest: boolean): void {
  const panel = document.querySelector("#result");
  if (!(panel instanceof HTMLElement)) {
    return;
  }
  panel.hidden = false;
  setText("#result-title", texts.over);
  const flash = document.querySelector("#flash");
  if (flash instanceof HTMLElement) {
    flash.hidden = !newBest;
    flash.textContent = texts.newBest;
  }
  const body = `${texts.score} ${world.player.score}. ${texts.shells} ${world.player.shells}. ${texts.best} ${world.best}.`;
  setText("#result-body", body);
}

export function hideResult(): void {
  const panel = document.querySelector("#result");
  if (panel instanceof HTMLElement) {
    panel.hidden = true;
  }
}

function setText(selector: string, value: string): void {
  const node = document.querySelector(selector);
  if (node) {
    node.textContent = value;
  }
}
