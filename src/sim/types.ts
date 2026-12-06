export const SAVE_VERSION = 1;

export type Dir = "up" | "down" | "left" | "right";
export type Phase = "ready" | "play" | "over";
export type Surface = "start" | "sand" | "water" | "pool";
export type Role = "start" | "road" | "home";

export interface SaveData {
  version: number;
  best: number;
  runs: number;
}

export interface LaneDef {
  role: Role;
  surface: Surface;
  hazards: number;
  shells: number;
  hazardSpeed: number;
  shellSpeed: number;
  hazardW: number;
  shellW: number;
}

export interface GameConfig {
  width: number;
  laneH: number;
  cols: number;
  lives: number;
  stepMs: number;
  lanePoints: number;
  shellPoints: number;
  homePoints: number;
  maxSize: number;
  lanes: LaneDef[];
}

export interface Texts {
  title: string;
  hint: string;
  over: string;
  again: string;
  lives: string;
  score: string;
  size: string;
  best: string;
  cracked: string;
  pool: string;
  grew: string;
  shells: string;
  start: string;
  step1: string;
  step2: string;
  step3: string;
  newBest: string;
  sizeOf: string;
  sound: string;
}

export interface Actor {
  lane: number;
  x: number;
  w: number;
  speed: number;
  kind: "shell" | "hazard";
  variant: number;
  taken: boolean;
}

export interface Player {
  x: number;
  lane: number;
  size: number;
  lives: number;
  score: number;
  shells: number;
  maxLane: number;
  phase: Phase;
  invuln: number;
}

export interface World {
  w: number;
  h: number;
  laneH: number;
  cols: number;
  laneCount: number;
  surfaces: Surface[];
  actors: Actor[];
  best: number;
  runs: number;
  speedMul: number;
  crossing: number;
  playTime: number;
  hopCd: number;
  hopAnim: number;
  hopX: number;
  hopY: number;
  faceX: number;
  faceY: number;
  message: string;
  messageT: number;
  player: Player;
}
