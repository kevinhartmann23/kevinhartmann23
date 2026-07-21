import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { profileContent } from "../src/profile/content.js";
import { renderTerminalHeroSvg } from "../src/profile/render-terminal-svg.js";

const heroPath = "assets/profile-terminal-hero.svg";

async function writeTextFile(path: string, contents: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents, "utf8");
}

await writeTextFile(heroPath, renderTerminalHeroSvg(profileContent));

console.log(`Generated ${heroPath}`);
