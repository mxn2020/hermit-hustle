import rawGame from "../../config/game.json";
import rawTexts from "../../config/texts_en.json";
import type { GameConfig, LaneDef, Role, Surface, Texts } from "./types";

export const game: GameConfig = parseGame(rawGame);
export const texts: Texts = rawTexts;

function parseGame(data: typeof rawGame): GameConfig {
  return {
    width: data.width,
    laneH: data.laneH,
    cols: data.cols,
    lives: data.lives,
    stepMs: data.stepMs,
    lanePoints: data.lanePoints,
    shellPoints: data.shellPoints,
    homePoints: data.homePoints,
    maxSize: data.maxSize,
    lanes: data.lanes.map(parseLane),
  };
}

function parseLane(lane: (typeof rawGame.lanes)[number]): LaneDef {
  return {
    role: parseRole(lane.role),
    surface: parseSurface(lane.surface),
    hazards: lane.hazards,
    shells: lane.shells,
    hazardSpeed: lane.hazardSpeed,
    shellSpeed: lane.shellSpeed,
    hazardW: lane.hazardW,
    shellW: lane.shellW,
  };
}

function parseRole(value: string): Role {
  if (value === "start" || value === "road" || value === "home") {
    return value;
  }
  return "road";
}

function parseSurface(value: string): Surface {
  if (value === "start" || value === "sand" || value === "water" || value === "pool") {
    return value;
  }
  return "sand";
}
