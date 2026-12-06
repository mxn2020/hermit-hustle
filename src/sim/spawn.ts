import { game } from "./config";
import { wrap } from "./geom";
import type { Actor, LaneDef, World } from "./types";

export function buildWorld(best: number, runs: number): World {
  const lanes = game.lanes;
  const actors: Actor[] = [];
  for (let i = 0; i < lanes.length; i += 1) {
    const lane = lanes[i];
    if (lane) {
      spawnLane(actors, lane, i);
    }
  }
  return {
    w: game.width,
    h: lanes.length * game.laneH,
    laneH: game.laneH,
    cols: game.cols,
    laneCount: lanes.length,
    surfaces: lanes.map((item) => item.surface),
    actors,
    best,
    runs,
    speedMul: 1,
    crossing: 0,
    playTime: 0,
    hopCd: 0,
    hopAnim: 0,
    hopX: 0,
    hopY: 0,
    faceX: 1,
    faceY: -1,
    message: "",
    messageT: 0,
    player: {
      x: game.width / 2,
      lane: 0,
      size: 0,
      lives: game.lives,
      score: 0,
      shells: 0,
      maxLane: 0,
      phase: "ready",
      invuln: 0,
    },
  };
}

function spawnLane(actors: Actor[], lane: LaneDef, index: number): void {
  pushKind(actors, index, "hazard", lane.hazards, lane.hazardSpeed, lane.hazardW);
  pushKind(actors, index, "shell", lane.shells, lane.shellSpeed, lane.shellW);
}

function pushKind(
  actors: Actor[],
  index: number,
  kind: Actor["kind"],
  count: number,
  speed: number,
  span: number,
): void {
  if (count <= 0 || span <= 0) {
    return;
  }
  const gap = game.width / count;
  for (let n = 0; n < count; n += 1) {
    const shift = (index % 3) * gap * 0.2;
    actors.push({
      lane: index,
      x: wrap(n * gap + shift, game.width),
      w: span,
      speed,
      kind,
      variant: (n + index) % 3,
      taken: false,
    });
  }
}
