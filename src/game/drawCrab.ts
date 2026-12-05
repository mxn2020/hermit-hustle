import Phaser from "phaser";
import { laneCenterY } from "../sim/geom";
import type { World } from "../sim/types";

export function paintCrab(g: Phaser.GameObjects.Graphics, world: World, time: number): void {
  g.clear();
  const player = world.player;
  const blink = player.invuln > 0 && Math.floor(time / 80) % 2 === 0;
  if (blink) {
    return;
  }
  const baseY = laneCenterY(world.laneCount, world.laneH, player.lane);
  const x = player.x + world.hopX * world.hopAnim * 10;
  const y = baseY + world.hopY * world.hopAnim * 12 - world.hopAnim * 8;
  const scale = 1 + player.size * 0.12;
  paintLegs(g, x, y, scale, world.faceX);
  if (player.size > 0) {
    paintWornShell(g, x, y, scale, player.size);
  }
  g.fillStyle(0xe25b32, 1);
  g.fillEllipse(x, y, 22 * scale, 16 * scale);
  paintEyes(g, x, y, scale, world.faceX);
}

function paintLegs(g: Phaser.GameObjects.Graphics, x: number, y: number, scale: number, faceX: number): void {
  g.lineStyle(2, 0xb8432a, 1);
  const reach = 14 * scale;
  for (let i = 0; i < 3; i += 1) {
    const oy = (i - 1) * 5 * scale;
    g.beginPath();
    g.moveTo(x - 4 * scale, y + oy);
    g.lineTo(x - reach, y + oy + 6 * scale);
    g.moveTo(x + 4 * scale, y + oy);
    g.lineTo(x + reach, y + oy + 6 * scale);
    g.strokePath();
  }
  g.lineStyle(3, 0xc4472a, 1);
  g.beginPath();
  g.moveTo(x + faceX * 6 * scale, y + 2);
  g.lineTo(x + faceX * 18 * scale, y + 8 * scale);
  g.strokePath();
}

function paintWornShell(g: Phaser.GameObjects.Graphics, x: number, y: number, scale: number, size: number): void {
  const radius = (9 + size * 2) * scale;
  g.fillStyle(0xf2d2a2, 1);
  g.fillCircle(x - 2 * scale, y + scale, radius);
  g.fillStyle(0xd9894a, 1);
  g.fillCircle(x + 2 * scale, y + 2 * scale, radius * 0.62);
  g.fillStyle(0xfff6ea, 1);
  g.fillCircle(x + 5 * scale, y + 2 * scale, Math.max(2, radius * 0.22));
}

function paintEyes(g: Phaser.GameObjects.Graphics, x: number, y: number, scale: number, faceX: number): void {
  const ox = faceX * 5 * scale;
  const ey = y - 8 * scale;
  g.lineStyle(2, 0xe25b32, 1);
  g.beginPath();
  g.moveTo(x - 3 * scale, y - 4 * scale);
  g.lineTo(x + ox - 4 * scale, ey);
  g.moveTo(x + 3 * scale, y - 4 * scale);
  g.lineTo(x + ox + 4 * scale, ey);
  g.strokePath();
  g.fillStyle(0xfffaf3, 1);
  g.fillCircle(x + ox - 4 * scale, ey, 4 * scale);
  g.fillCircle(x + ox + 4 * scale, ey, 4 * scale);
  g.fillStyle(0x1b2430, 1);
  g.fillCircle(x + ox - 3 * scale, ey, 1.6 * scale);
  g.fillCircle(x + ox + 5 * scale, ey, 1.6 * scale);
}
