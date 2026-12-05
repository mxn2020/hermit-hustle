import "./style.css";
import { nullAds } from "./ads/nullAds";
import { startGame } from "./game/boot";
import { localPlatform } from "./platform/localPlatform";
import { bindInput } from "./ui/input";
import { mountHud } from "./ui/hud";

const stage = document.querySelector("#stage");
if (!(stage instanceof HTMLElement)) {
  throw new Error("Missing stage");
}

const ads = nullAds();
const platform = localPlatform();
mountHud();
bindInput();
startGame(stage);

void ads.showMidgame("boot").then((result) => {
  if (result === "shown" && platform.name !== "local") {
    return;
  }
});
