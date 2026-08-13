import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { profileContent } from "./content.js";
import {
  type ProfileTheme,
  renderCapabilitiesPanelSvg,
  renderContactIconSvg,
  renderProfileSummaryPanelSvg,
  renderStoryPanelSvg,
  renderTitleCardSvg
} from "./render-profile-panels-svg.js";
import { renderReadme } from "./render-readme.js";
import { renderTerminalHeroSvg } from "./render-terminal-svg.js";

async function writeTextFile(path: string, contents: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents, "utf8");
}

async function writeThemePair(
  basePath: string,
  render: (theme: ProfileTheme) => string
): Promise<void> {
  await writeTextFile(basePath.replace(".svg", "-light.svg"), render("light"));
  await writeTextFile(basePath.replace(".svg", "-dark.svg"), render("dark"));
}

export async function writeArtifacts(): Promise<void> {
  await writeTextFile("assets/profile-terminal-hero.svg", renderTerminalHeroSvg(profileContent));
  await writeThemePair("assets/profile-title-card.svg", (theme) => renderTitleCardSvg(profileContent, theme));
  await writeThemePair("assets/profile-summary-panel.svg", (theme) => renderProfileSummaryPanelSvg(profileContent, theme));
  await writeThemePair("assets/profile-capabilities-panel.svg", (theme) => renderCapabilitiesPanelSvg(profileContent, theme));
  await writeThemePair("assets/profile-story-panel.svg", (theme) => renderStoryPanelSvg(profileContent, theme));
  await writeThemePair("assets/contact-email-icon.svg", (theme) => renderContactIconSvg("email", theme));
  await writeThemePair("assets/contact-linkedin-icon.svg", (theme) => renderContactIconSvg("linkedin", theme));
  await writeThemePair("assets/contact-location-icon.svg", (theme) => renderContactIconSvg("location", theme));
  await writeTextFile("README.md", renderReadme(profileContent));
}
