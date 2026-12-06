import "./style.css";
import { nullAds } from "./ads/nullAds";
import shell from "@geenius/shell";
import { suspendAudio } from "./audio/tones";
import { initAnalytics } from "./platform/analytics";
import type { PlayScene } from "./game/play";
import { startGame } from "./game/boot";
import { localPlatform } from "./platform/localPlatform";
import { bindInput } from "./ui/input";
import { mountHud } from "./ui/hud";

const stage = document.querySelector("#stage");
if (!(stage instanceof HTMLElement)) {
  throw new Error("Missing stage");
}

shell.init({ gameId: "hermit-hustle", version: "0.2.0" });
initAnalytics("0.2.0");
const ads = nullAds();
const platform = localPlatform();
mountHud();
bindInput();
const phaser = startGame(stage);
const setPause = (on: boolean): void => {
  const scene = phaser.scene.getScene("play") as PlayScene | null;
  if (scene) {
    scene.paused = on;
  }
  if (on) {
    suspendAudio();
  }
};
window.addEventListener("blur", () => setPause(true));
window.addEventListener("focus", () => setPause(false));
document.addEventListener("visibilitychange", () => setPause(document.hidden));
shell.onPause(() => setPause(true));
shell.onResume(() => setPause(false));
shell.loading.done();
if (new URLSearchParams(location.search).has("debug")) Object.assign(window, { hhGame: phaser });

void ads.showMidgame("boot").then((result) => {
  if (result === "shown" && platform.name !== "local") {
    return;
  }
});
