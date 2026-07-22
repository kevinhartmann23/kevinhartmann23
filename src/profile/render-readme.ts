import type { ProfileContent } from "./content.js";

const renderList = (items: string[]): string => items.map((item) => `- ${item}`).join("\n");

const renderStackTable = (groups: ProfileContent["stackGroups"]): string =>
  [
    "<table>",
    "  <tr>",
    ...groups.map(
      (group) =>
        `    <td valign="top"><strong>${group.label}</strong><br/>${group.items.join(" · ")}</td>`
    ),
    "  </tr>",
    "</table>"
  ].join("\n");

export function renderReadme(content: ProfileContent): string {
  return [
    `<p align="center"><img src="assets/profile-terminal-hero.svg" alt="${content.name} terminal hero" width="960" /></p>`,
    "",
    `<h1 align="center">${content.name}</h1>`,
    "",
    `<p align="center"><strong>${content.title}</strong></p>`,
    "",
    `<p align="center">${content.positioning}</p>`,
    "",
    `> ${content.intro}`,
    "",
    "## What I Bring",
    "",
    renderList(content.strengths),
    "",
    "## Selected Capabilities",
    "",
    renderStackTable(content.stackGroups),
    "",
    "## Career Story",
    "",
    content.story,
    "",
    "## Connect",
    "",
    `- Email: ${content.email}`,
    `- LinkedIn: ${content.linkedin}`,
    `- GitHub: ${content.github}`,
    `- Location: ${content.location}`,
    "",
    content.hiringCta,
    ""
  ].join("\n");
}
