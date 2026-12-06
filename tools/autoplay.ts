// Headless auto-play: npm run sim. Bots hop up the lanes with a short look-ahead; skill = how far ahead they check and how often they slip. Reports how many reach the tide pool within 60 s. Not part of the build.
import { begin, hop, tick } from "../src/sim/rules";
import { buildWorld } from "../src/sim/spawn";
import type { Dir, World } from "../src/sim/types";

let seed = 5;
const rnd = (): number => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

function safeAfter(world: World, dir: Dir, ahead: number): boolean {
  const w = structuredClone(world);
  w.hopCd = 0;
  hop(w, dir);
  const lives = w.player.lives;
  for (let t = 0; t < ahead; t += 0.03) {
    tick(w, 0.03);
    if (w.player.lives < lives) return false;
  }
  return true;
}

/** ahead: seconds the bot looks forward; slip: chance it hops blindly. */
function play(ahead: number, slip: number, secs: number): { home: boolean; secs: number; lives: number } {
  const w = buildWorld(0, 0);
  begin(w);
  for (let t = 0; t < secs; t += 0.05) {
    if (w.hopCd <= 0) {
      if (rnd() < slip) hop(w, "up");
      else if (safeAfter(w, "up", ahead)) hop(w, "up");
      else if (safeAfter(w, "left", ahead) && rnd() < 0.3) hop(w, "left");
      else if (safeAfter(w, "right", ahead) && rnd() < 0.3) hop(w, "right");
    }
    tick(w, 0.05);
    if (w.crossing > 0) return { home: true, secs: t, lives: w.player.lives };
    if (w.player.phase === "over") break;
  }
  return { home: false, secs: secs, lives: w.player.lives };
}

for (const [name, ahead, slip] of [["careful", 0.3, 0.01], ["average", 0.2, 0.05], ["button-masher", 0.03, 0.5]] as const) {
  const rs = Array.from({ length: 150 }, () => play(ahead, slip, 60));
  const won = rs.filter((r) => r.home);
  const avg = won.length ? won.reduce((a, r) => a + r.secs, 0) / won.length : 0;
  console.log(`${name.padEnd(14)} reach the pool in 60 s: ${Math.round((won.length / rs.length) * 100)}%  (avg ${avg.toFixed(0)} s)`);
}
