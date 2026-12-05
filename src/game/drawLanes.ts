import Phaser from "phaser";
import type { Surface, World } from "../sim/types";

export function paintLanes(g: Phaser.GameObjects.Graphics, world: World): void {
  g.clear();
  for (let i = 0; i < world.laneCount; i += 1) {
    const y = (world.laneCount - 1 - i) * world.laneH;
    const surface = world.surfaces[i] ?? "sand";
    g.fillStyle(surfaceColor(surface, i), 1);
    g.fillRect(0, y, world.w, world.laneH);
    paintMarks(g, surface, y, world.w, world.laneH);
  }
}

function surfaceColor(surface: Surface, index: number): number {
  if (surface === "start") {
    return 0xe7c98a;
  }
  if (surface === "pool") {
    return 0x14656e;
  }
  if (surface === "water") {
    return index % 2 === 0 ? 0x2f95c4 : 0x217eab;
  }
  return index % 2 === 0 ? 0xd7b56d : 0xe4c588;
}

function paintMarks(
  g: Phaser.GameObjects.Graphics,
  surface: Surface,
  y: number,
  w: number,
  h: number,
): void {
  if (surface === "water") {
    g.fillStyle(0xffffff, 0.18);
    for (let i = 0; i < 4; i += 1) {
      g.fillEllipse(40 + i * (w / 4), y + h * 0.45, 36, 8);
    }
    return;
  }
  if (surface === "sand" || surface === "start") {
    g.fillStyle(0xc4a46a, 0.45);
    for (let i = 0; i < 5; i += 1) {
      g.fillCircle(28 + i * (w / 5), y + h * 0.72, 3);
    }
    return;
  }
  g.fillStyle(0x0e4a50, 0.4);
  g.fillEllipse(w * 0.5, y + h * 0.62, w * 0.62, h * 0.36);
}
