import type { ProfileContent } from "./content.js";

const renderThemePicture = (basePath: string, alt: string, width: number): string =>
  [
    "<picture>",
    `  <source media="(prefers-color-scheme: dark)" srcset="${basePath.replace(".svg", "-dark.svg")}">`,
    `  <source media="(prefers-color-scheme: light)" srcset="${basePath.replace(".svg", "-light.svg")}">`,
    `  <img src="${basePath.replace(".svg", "-light.svg")}" alt="${alt}" width="${width}" />`,
    "</picture>"
  ].join("\n");

const renderConnectLinks = (): string =>
  `<p align="center"><a href="mailto:kevinhartmann23@gmail.com">${renderThemePicture("assets/contact-email-icon.svg", "Email", 92)}</a> <a href="https://linkedin.com/in/kevin-hartmann">${renderThemePicture("assets/contact-linkedin-icon.svg", "LinkedIn", 92)}</a> <a href="https://maps.google.com/?q=Longmont,+CO">${renderThemePicture("assets/contact-location-icon.svg", "Location", 92)}</a></p>`;

export function renderReadme(content: ProfileContent): string {
  const lines = [
    `<p align="center"><img src="assets/profile-terminal-hero.svg" alt="${content.name} terminal hero" width="960" /></p>`,
    "",
    `<p align="center">${renderThemePicture("assets/profile-title-card.svg", `${content.name} title card`, 960)}</p>`,
    "",
    `<p align="center">${renderThemePicture("assets/profile-summary-panel.svg", `${content.name} leadership summary`, 960)}</p>`,
    "",
    `<p align="center">${renderThemePicture("assets/profile-capabilities-panel.svg", `${content.name} capabilities`, 960)}</p>`,
    "",
    `<p align="center">${renderThemePicture("assets/profile-story-panel.svg", `${content.name} career story`, 960)}</p>`,
    "",
    `<h2 align="center">Connect</h2>`,
    "",
    renderConnectLinks(),
    ""
  ];

  if (content.hiringCta) {
    lines.push("", content.hiringCta, "");
  }

  return lines.join("\n");
}
