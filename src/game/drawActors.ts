import Phaser from "phaser";
import { laneCenterY } from "../sim/geom";
import type { Actor, World } from "../sim/types";

const SHELLS = [0xf6e2c4, 0xf3b6c8, 0xf7d27a];
const INKS = [0xe0b184, 0xd989a8, 0xe0b15a];

export function paintActors(g: Phaser.GameObjects.Graphics, world: World): void {
  g.clear();
  for (const actor of world.actors) {
    if (actor.taken) {
      continue;
    }
    paintOne(g, world, actor, actor.x);
    if (actor.x < actor.w) {
      paintOne(g, world, actor, actor.x + world.w);
    }
    if (actor.x > world.w - actor.w) {
      paintOne(g, world, actor, actor.x - world.w);
    }
  }
}

function paintOne(g: Phaser.GameObjects.Graphics, world: World, actor: Actor, x: number): void {
  const y = laneCenterY(world.laneCount, world.laneH, actor.lane);
  if (actor.kind === "shell") {
    paintShell(g, x, y, actor.w, actor.variant);
    return;
  }
  paintHazard(g, x, y, actor.w, actor.variant);
}

function paintHazard(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, variant: number): void {
  if (variant === 0) {
    paintGull(g, x, y, w);
    return;
  }
  if (variant === 1) {
    paintBottle(g, x, y, w);
    return;
  }
  paintWood(g, x, y, w);
}

function paintGull(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number): void {
  g.fillStyle(0xf7f7f7, 1);
  g.fillEllipse(x, y, w * 0.9, w * 0.38);
  g.fillStyle(0xf2b705, 1);
  g.fillTriangle(x + w * 0.28, y, x + w * 0.48, y - 4, x + w * 0.48, y + 4);
  g.fillStyle(0x20262e, 1);
  g.fillCircle(x + w * 0.12, y - 3, 2);
}

function paintBottle(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number): void {
  g.fillStyle(0x3d9a78, 0.95);
  g.fillRoundedRect(x - w * 0.22, y - w * 0.16, w * 0.44, w * 0.34, 4);
  g.fillStyle(0xd5fff1, 1);
  g.fillRect(x - w * 0.06, y - w * 0.32, w * 0.12, w * 0.18);
}

function paintWood(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number): void {
  g.fillStyle(0x8a5a32, 1);
  g.fillRoundedRect(x - w / 2, y - 7, w, 14, 5);
  g.fillStyle(0x6b4426, 1);
  g.fillRect(x - 2, y - 7, 4, 14);
}

function paintShell(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, variant: number): void {
  const color = SHELLS[variant] ?? SHELLS[0];
  const ink = INKS[variant] ?? INKS[0];
  g.fillStyle(color, 1);
  g.fillCircle(x, y, w * 0.34);
  g.fillStyle(ink, 1);
  g.fillCircle(x + w * 0.08, y + 2, w * 0.2);
  g.fillStyle(0xfffaf3, 1);
  g.fillCircle(x + w * 0.14, y + 3, Math.max(2, w * 0.07));
}
