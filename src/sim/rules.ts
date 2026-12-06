import { game, texts } from "./config";
import { circleDelta, clamp, wrap } from "./geom";
import type { Actor, Dir, World } from "./types";

export function hop(world: World, dir: Dir): void {
  if (world.player.phase !== "play" || world.hopCd > 0) {
    return;
  }
  const cell = world.w / world.cols;
  if (dir === "left") {
    stepX(world, -cell);
    return;
  }
  if (dir === "right") {
    stepX(world, cell);
    return;
  }
  if (dir === "up") {
    stepLane(world, 1);
    return;
  }
  stepLane(world, -1);
}

export function begin(world: World): void {
  if (world.player.phase === "ready") {
    world.player.phase = "play";
  }
}

export function tick(world: World, dt: number): void {
  const step = Math.min(dt, 0.05);
  if (world.player.phase === "play") {
    world.playTime += step;
  }
  world.hopCd = Math.max(0, world.hopCd - step);
  world.hopAnim = Math.max(0, world.hopAnim - step * 5);
  world.messageT = Math.max(0, world.messageT - step);
  world.player.invuln = Math.max(0, world.player.invuln - step);
  if (world.player.phase !== "ready") {
    moveActors(world, step);
  }
  if (world.player.phase !== "play") {
    return;
  }
  if (world.player.invuln <= 0) {
    resolve(world);
  }
  if (world.player.phase === "play" && world.player.lane === world.laneCount - 1) {
    reachHome(world);
  }
  if (world.player.score > world.best) {
    world.best = world.player.score;
  }
}

function stepX(world: World, delta: number): void {
  const next = clamp(world.player.x + delta, 16, world.w - 16);
  if (next === world.player.x) {
    return;
  }
  world.player.x = next;
  world.faceX = delta < 0 ? -1 : 1;
  beginHop(world, world.faceX, 0);
}

function stepLane(world: World, delta: number): void {
  const next = world.player.lane + delta;
  if (next < 0 || next >= world.laneCount) {
    return;
  }
  world.player.lane = next;
  world.faceY = delta > 0 ? -1 : 1;
  beginHop(world, 0, world.faceY);
  if (delta > 0) {
    scoreLane(world);
  }
}

function beginHop(world: World, hx: number, hy: number): void {
  world.hopCd = game.stepMs / 1000;
  world.hopAnim = 1;
  world.hopX = hx;
  world.hopY = hy;
}

function scoreLane(world: World): void {
  const lane = world.player.lane;
  if (lane > world.player.maxLane && lane < world.laneCount - 1) {
    const steps = lane - world.player.maxLane;
    world.player.score += steps * game.lanePoints;
    world.player.maxLane = lane;
  }
}

function moveActors(world: World, dt: number): void {
  for (const actor of world.actors) {
    const next = actor.x + actor.speed * world.speedMul * dt;
    actor.x = wrap(next, world.w);
  }
}

function resolve(world: World): void {
  let shell: Actor | null = null;
  for (const actor of world.actors) {
    if (actor.lane !== world.player.lane || actor.taken) {
      continue;
    }
    if (!overlaps(world, actor)) {
      continue;
    }
    if (actor.kind === "hazard") {
      hurt(world);
      return;
    }
    shell = actor;
  }
  if (shell) {
    collect(world, shell);
  }
}

function overlaps(world: World, actor: Actor): boolean {
  const radius = 11 + world.player.size * 1.25;
  const dx = circleDelta(actor.x, world.player.x, world.w);
  return Math.abs(dx) < actor.w / 2 + radius;
}

function collect(world: World, actor: Actor): void {
  actor.taken = true;
  world.player.shells += 1;
  world.player.score += game.shellPoints + world.player.size * 5;
  if (world.player.size < game.maxSize) {
    world.player.size += 1;
  }
  say(world, texts.grew);
}

function hurt(world: World): void {
  if (world.player.size > 0) {
    world.player.size -= 1;
  }
  world.player.lives -= 1;
  world.player.invuln = 0.9;
  world.player.maxLane = 0;
  world.player.lane = 0;
  world.player.x = world.w / 2;
  if (world.player.lives <= 0) {
    world.player.phase = "over";
    world.message = "";
    world.messageT = 0;
    return;
  }
  say(world, texts.cracked);
}

function reachHome(world: World): void {
  world.player.score += game.homePoints + world.crossing * 20;
  world.crossing += 1;
  world.speedMul = Math.min(2.4, 1 + world.crossing * 0.15);
  world.player.maxLane = 0;
  world.player.lane = 0;
  world.player.x = world.w / 2;
  world.player.invuln = 0.45;
  for (const actor of world.actors) {
    actor.taken = false;
  }
  say(world, texts.pool);
}

function say(world: World, text: string): void {
  world.message = text;
  world.messageT = 1.4;
}
