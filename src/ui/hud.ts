import { texts } from "../sim/config";
import type { World } from "../sim/types";
import { emitRestart } from "./bus";

export function mountHud(): void {
  setText("#title", texts.title);
  setText("#hint", texts.hint);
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
  setText("#size", `${texts.size} ${world.player.size}`);
  setText("#best", `${texts.best} ${world.best}`);
  const toast = document.querySelector("#toast");
  if (!(toast instanceof HTMLElement)) {
    return;
  }
  const show = world.messageT > 0 && world.message.length > 0;
  toast.hidden = !show;
  toast.textContent = world.message;
}

export function showResult(world: World): void {
  const panel = document.querySelector("#result");
  if (!(panel instanceof HTMLElement)) {
    return;
  }
  panel.hidden = false;
  setText("#result-title", texts.over);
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
