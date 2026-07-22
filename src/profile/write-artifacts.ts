import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { profileContent } from "./content.js";
import { renderReadme } from "./render-readme.js";
import { renderTerminalHeroSvg } from "./render-terminal-svg.js";

async function writeTextFile(path: string, contents: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents, "utf8");
}

export async function writeArtifacts(): Promise<void> {
  await writeTextFile("assets/profile-terminal-hero.svg", renderTerminalHeroSvg(profileContent));
  await writeTextFile("README.md", renderReadme(profileContent));
}
