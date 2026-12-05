import type { SaveData } from "./types";
import { SAVE_VERSION } from "./types";

const KEY = "hermit-hustle";

export function loadSave(): SaveData {
  const parsed = read();
  if (parsed) {
    return parsed;
  }
  return { version: SAVE_VERSION, best: 0, runs: 0 };
}

function read(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      return null;
    }
    const data = JSON.parse(raw) as Partial<SaveData>;
    return migrate(data);
  } catch {
    return null;
  }
}

export function migrate(data: Partial<SaveData>): SaveData | null {
  if (data.version !== SAVE_VERSION) {
    return null;
  }
  if (typeof data.best !== "number" || typeof data.runs !== "number") {
    return null;
  }
  return { version: SAVE_VERSION, best: data.best, runs: data.runs };
}

export function writeSave(best: number, runs: number): void {
  const data: SaveData = { version: SAVE_VERSION, best, runs };
  localStorage.setItem(KEY, JSON.stringify(data));
}
