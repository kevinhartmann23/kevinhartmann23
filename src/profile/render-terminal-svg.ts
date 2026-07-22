import type { ProfileContent } from "./content.js";

const escapeXml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

function wrapText(value: string, maxChars: number): string[] {
  const words = value.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;

    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
    }

    current = word;
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

export function renderTerminalHeroSvg(content: ProfileContent): string {
  const segments = [
    { lines: ["$ ./whois kevin-hartmann"], fill: "#5eead4", fontSize: 22, lineHeight: 30 },
    { lines: [content.name], fill: "#f8fafc", fontSize: 22, lineHeight: 30 },
    { lines: [content.title], fill: "#f8fafc", fontSize: 28, lineHeight: 34 },
    {
      lines: wrapText(content.positioning, 58),
      fill: "#cbd5e1",
      fontSize: 18,
      lineHeight: 24
    },
    {
      lines: wrapText(`status: ${content.status}`, 58),
      fill: "#86efac",
      fontSize: 18,
      lineHeight: 24
    }
  ];

  let currentY = 88;
  const textParts: string[] = [];

  for (const segment of segments) {
    for (const line of segment.lines) {
      textParts.push(
        `<text x="56" y="${currentY}" fill="${segment.fill}" font-size="${segment.fontSize}" font-family="'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace">${escapeXml(line)}</text>`
      );
      currentY += segment.lineHeight;
    }

    currentY += 6;
  }

  const cursorHeight = 16;
  const cursorY = Math.min(currentY - 4, 318);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="960" height="360" viewBox="0 0 960 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(content.name)} terminal profile hero</title>
  <desc id="desc">${escapeXml(content.title)} with terminal-styled landing page hero.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="960" y2="360">
      <stop stop-color="#020617"/>
      <stop offset="1" stop-color="#111827"/>
    </linearGradient>
    <filter id="shadow" x="0" y="0" width="960" height="360">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#020617" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect x="24" y="24" width="912" height="312" rx="22" fill="url(#bg)" filter="url(#shadow)"/>
  <rect x="24" y="24" width="912" height="40" rx="22" fill="#0f172a"/>
  <circle cx="52" cy="44" r="6" fill="#fb7185"/>
  <circle cx="72" cy="44" r="6" fill="#fbbf24"/>
  <circle cx="92" cy="44" r="6" fill="#34d399"/>
  <text x="128" y="49" fill="#64748b" font-size="15" font-family="'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace">kevin@github-profile: ~</text>
  ${textParts.join("")}
  <rect x="56" y="${cursorY}" width="12" height="${cursorHeight}" fill="#5eead4">
    <animate attributeName="opacity" values="1;1;0;0;1" dur="1.2s" repeatCount="indefinite"/>
  </rect>
</svg>`;
}
