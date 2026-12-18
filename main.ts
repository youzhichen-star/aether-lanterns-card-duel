// Aether Lanterns — entrypoint (Node 22).
// Copies the static game and its screenshots into out/ and writes dossier.json
// describing the entry for judging. No network, no dependencies.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL(".", import.meta.url).pathname;
const out = join(root, "out");
mkdirSync(out, { recursive: true });

cpSync(join(root, "game"), join(out, "game"), { recursive: true });

const shotsDir = join(root, "screenshots");
const screenshots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];
if (screenshots.length) {
  cpSync(shotsDir, join(out, "screenshots"), { recursive: true });
}

const dossier = {
  title: "Aether Lanterns — a card duel at dusk",
  summary:
    "An original offline card duel: spend energy, chain the same element for Resonance +2, " +
    "raise shields and snuff out the Lantern Keeper before your own lantern goes out.",
  how_to_play: [
    "Open game/index.html in a desktop browser (works offline, no network requests).",
    "Click a card or press 1-7 to play it; Arrow keys choose, Enter plays the chosen card.",
    "Space ends your turn; M toggles sound; R restarts.",
    "Energy refills and grows 3 to 6 each round. Playing two cards of the same element " +
      "in one turn makes the second resonate for +2 damage, healing or shield.",
    "Reduce the Keeper to 0 life before your own life reaches 0. Shields soak damage; " +
      "an empty deck causes escalating fatigue.",
  ],
  features: [
    "Title screen with three difficulties (Keeper at 26 / 30 / 34 life)",
    "Table showing both hands, played cards, life totals, shields, energy, deck and discard counts",
    "26-card decks across four elements (Ember, Tide, Leaf, Stone) with readable costs and effects",
    "Heuristic AI opponent, battle log, WebAudio sound effects, keyboard and mouse play",
    "Win and loss screens with match statistics",
  ],
  screenshots: screenshots.map((f) => "screenshots/" + f),
  entry: "game/index.html",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Aether Lanterns: wrote out/game, out/screenshots (" + screenshots.length + "), out/dossier.json");
