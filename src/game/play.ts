import Phaser from "phaser";
import { blip } from "../audio/tones";
import { game } from "../sim/config";
import { buildWorld } from "../sim/spawn";
import { hop, tick } from "../sim/rules";
import { loadSave, writeSave } from "../sim/save";
import type { Phase, World } from "../sim/types";
import { onHop, onRestart } from "../ui/bus";
import { hideResult, paintHud, showResult } from "../ui/hud";
import { paintActors } from "./drawActors";
import { paintCrab } from "./drawCrab";
import { paintLanes } from "./drawLanes";

interface Snap {
  x: number;
  lane: number;
  size: number;
  lives: number;
  crossing: number;
  phase: Phase;
}

export class PlayScene extends Phaser.Scene {
  private world!: World;
  private bg!: Phaser.GameObjects.Graphics;
  private sprites!: Phaser.GameObjects.Graphics;
  private crab!: Phaser.GameObjects.Graphics;
  private snap: Snap = { x: 0, lane: 0, size: 0, lives: 0, crossing: 0, phase: "play" };
  private storedBest = 0;

  constructor() {
    super("play");
  }

  create(): void {
    const save = loadSave();
    this.world = buildWorld(save.best, save.runs);
    this.storedBest = save.best;
    this.bg = this.add.graphics();
    this.sprites = this.add.graphics();
    this.crab = this.add.graphics();
    paintLanes(this.bg, this.world);
    const label = { fontFamily: "Inter, Helvetica Neue, Arial, sans-serif", fontSize: "13px", color: "#d9fff8" };
    this.add.text(game.width / 2, 8, "TIDE POOL", label).setOrigin(0.5, 0);
    const beach = { fontFamily: label.fontFamily, fontSize: "13px", color: "#5a3b16" };
    this.add.text(game.width / 2, this.world.h - 8, "BEACH", beach).setOrigin(0.5, 1);
    onHop((dir) => hop(this.world, dir));
    onRestart(() => this.restart());
    this.capture();
    paintHud(this.world);
  }

  update(time: number, delta: number): void {
    tick(this.world, delta / 1000);
    this.fx();
    this.persist();
    paintActors(this.sprites, this.world);
    paintCrab(this.crab, this.world, time);
    paintHud(this.world);
    this.capture();
  }

  private restart(): void {
    const best = this.world.best;
    const runs = this.world.runs;
    this.world = buildWorld(best, runs);
    this.storedBest = best;
    hideResult();
    this.capture();
    paintHud(this.world);
  }

  private fx(): void {
    const p = this.world.player;
    if (p.lane !== this.snap.lane || p.x !== this.snap.x) {
      blip(420, 0.05, 0.04);
    }
    if (p.size > this.snap.size) {
      blip(660, 0.09, 0.05);
    }
    if (p.lives < this.snap.lives) {
      blip(140, 0.18, 0.06);
    }
    if (this.world.crossing > this.snap.crossing) {
      blip(520, 0.14, 0.05);
    }
  }

  private persist(): void {
    const p = this.world.player;
    if (p.phase === "over" && this.snap.phase !== "over") {
      this.world.runs += 1;
      writeSave(this.world.best, this.world.runs);
      this.storedBest = this.world.best;
      showResult(this.world);
      return;
    }
    if (this.world.best > this.storedBest) {
      this.storedBest = this.world.best;
      writeSave(this.world.best, this.world.runs);
    }
  }

  private capture(): void {
    const p = this.world.player;
    this.snap.x = p.x;
    this.snap.lane = p.lane;
    this.snap.size = p.size;
    this.snap.lives = p.lives;
    this.snap.crossing = this.world.crossing;
    this.snap.phase = p.phase;
  }
}
