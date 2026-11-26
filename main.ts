import { mkdirSync, writeFileSync } from "node:fs";

// The best advice I ever got, word for word: my grandmother's rule about
// lending money, and the twenty dollars that made me feel what it meant.
const entry =
  "My grandmother told me never to lend money I couldn't afford to lose, " +
  "then handed me twenty dollars and said, 'Now you know what it feels like to mean it.'";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
}

main();
