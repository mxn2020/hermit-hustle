import Phaser from "phaser";
import { game } from "../sim/config";
import { PlayScene } from "./play";

export function startGame(parent: HTMLElement): Phaser.Game {
  const height = game.lanes.length * game.laneH;
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    backgroundColor: "#0e4d5c",
    width: game.width,
    height,
    banner: false,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: game.width,
      height,
    },
    scene: [PlayScene],
  });
}
