import type { ProfileContent } from "./content.js";

const WIDTH = 960;
const OUTER_PADDING = 32;
const CARD_RADIUS = 24;
const BODY_FONT = "'Avenir Next', 'Segoe UI', Arial, sans-serif";
const MONO_FONT = "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

export type ProfileTheme = "light" | "dark";

type ThemeTokens = {
  accentStart: string;
  accentMid: string;
  accentEnd: string;
  frameStroke: string;
  titleText: string;
  bodyText: string;
  mutedText: string;
  chipFills: Record<string, string>;
  chipTexts: Record<string, string>;
  cardFill: string;
  cardStroke: string;
  cardAltFill: string;
  cardAltStroke: string;
  bubbleA: string;
  bubbleB: string;
  bubbleC: string;
};

function getThemeTokens(theme: ProfileTheme): ThemeTokens {
  if (theme === "dark") {
    return {
      accentStart: "#38BDF8",
      accentMid: "#FB923C",
      accentEnd: "#F472B6",
      frameStroke: "#334155",
      titleText: "#F8FAFC",
      bodyText: "#CBD5E1",
      mutedText: "#94A3B8",
      chipFills: {
        TITLE: "#082F49",
        SUMMARY: "#431407",
        STACK: "#052E16",
        STORY: "#3B0764"
      },
      chipTexts: {
        TITLE: "#BAE6FD",
        SUMMARY: "#FED7AA",
        STACK: "#BBF7D0",
        STORY: "#E9D5FF"
      },
      cardFill: "rgba(15,23,42,0.48)",
      cardStroke: "#334155",
      cardAltFill: "rgba(51,65,85,0.28)",
      cardAltStroke: "#475569",
      bubbleA: "rgba(56,189,248,0.22)",
      bubbleB: "rgba(251,146,60,0.18)",
      bubbleC: "rgba(52,211,153,0.18)"
    };
  }

  return {
    accentStart: "#0284C7",
    accentMid: "#F97316",
    accentEnd: "#E11D48",
    frameStroke: "#D7E3F4",
    titleText: "#0F172A",
    bodyText: "#475569",
    mutedText: "#64748B",
    chipFills: {
      TITLE: "#E0F2FE",
      SUMMARY: "#FFEDD5",
      STACK: "#DCFCE7",
      STORY: "#F3E8FF"
    },
    chipTexts: {
      TITLE: "#075985",
      SUMMARY: "#C2410C",
      STACK: "#166534",
      STORY: "#7C3AED"
    },
    cardFill: "rgba(255,255,255,0.78)",
    cardStroke: "#D7E3F4",
    cardAltFill: "rgba(255,247,237,0.82)",
    cardAltStroke: "#FED7AA",
    bubbleA: "#DBEAFE",
    bubbleB: "#FFEDD5",
    bubbleC: "#DCFCE7"
  };
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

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

function frameChrome(height: number, label: string, accentId: string, theme: ProfileTheme): string {
  const tokens = getThemeTokens(theme);
  const chipKey = label || "TITLE";
  const chipMarkup = label
    ? `<rect x="${OUTER_PADDING}" y="26" width="154" height="34" rx="17" fill="${tokens.chipFills[chipKey]}"/>
  <text x="${OUTER_PADDING + 18}" y="49" fill="${tokens.chipTexts[chipKey]}" font-size="13.5" font-weight="800" font-family="${MONO_FONT}" letter-spacing="0.14em">${escapeXml(label)}</text>`
    : "";

  return `
  <defs>
    <linearGradient id="${accentId}-line" x1="0" y1="0" x2="${WIDTH}" y2="0">
      <stop stop-color="${tokens.accentStart}"/>
      <stop offset="0.5" stop-color="${tokens.accentMid}"/>
      <stop offset="1" stop-color="${tokens.accentEnd}"/>
    </linearGradient>
  </defs>
  <rect x="8.5" y="8.5" width="${WIDTH - 17}" height="${height - 17}" rx="${CARD_RADIUS - 0.5}" stroke="${tokens.frameStroke}"/>
  ${chipMarkup}
  <rect x="${OUTER_PADDING}" y="72" width="${WIDTH - OUTER_PADDING * 2}" height="3" rx="1.5" fill="url(#${accentId}-line)"/>`;
}

function panelShell(label: string, height: number, accentId: string, body: string, title: string, theme: ProfileTheme): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title">
  <title id="title">${escapeXml(title)}</title>
  ${frameChrome(height, label, accentId, theme)}
  ${body}
</svg>`;
}

function renderEmailIcon(x: number, y: number): string {
  return `<rect x="${x}" y="${y}" width="52" height="38" rx="11" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.8"/><path d="M${x + 9} ${y + 12}L${x + 24.8} ${y + 23.2}C${x + 27} ${y + 24.8} ${x + 29} ${y + 24.8} ${x + 31.2} ${y + 23.2}L${x + 43} ${y + 13}" stroke="#C2410C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function renderLinkedinIcon(x: number, y: number): string {
  return `<rect x="${x}" y="${y}" width="52" height="52" rx="13" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.8"/><circle cx="${x + 15.5}" cy="${y + 16}" r="3.2" fill="#1D4ED8"/><path d="M${x + 15.5} ${y + 23}V${y + 37}" stroke="#1D4ED8" stroke-width="3.2" stroke-linecap="round"/><path d="M${x + 27.5} ${y + 37}V${y + 28.5}C${x + 27.5} ${y + 25.4} ${x + 30} ${y + 23} ${x + 33.8} ${y + 23}C${x + 37.7} ${y + 23} ${x + 40} ${y + 25.7} ${x + 40} ${y + 29.6}V${y + 37}" stroke="#1D4ED8" stroke-width="3.2" stroke-linecap="round"/>`;
}

function renderLocationIcon(x: number, y: number): string {
  return `<path d="M${x + 26} ${y + 50}C${x + 26} ${y + 50} ${x + 46} ${y + 31.2} ${x + 46} ${y + 21.7}C${x + 46} ${y + 11.8} ${x + 37.6} ${y + 5} ${x + 26} ${y + 5}C${x + 14.4} ${y + 5} ${x + 6} ${y + 11.8} ${x + 6} ${y + 21.7}C${x + 6} ${y + 31.2} ${x + 26} ${y + 50} ${x + 26} ${y + 50}Z" fill="#ECFDF5" stroke="#059669" stroke-width="2.8"/><circle cx="${x + 26}" cy="${y + 22}" r="7.2" fill="#10B981" stroke="#047857" stroke-width="2.4"/>`;
}

export function renderTitleCardSvg(content: ProfileContent, theme: ProfileTheme): string {
  const tokens = getThemeTokens(theme);
  const positioningLines = wrapText(content.positioning, 44);
  const statusLines = wrapText(content.status, 60);
  const nameY = 152;
  const titleY = 198;
  const positioningStartY = 238;
  const statusStartY = positioningStartY + positioningLines.length * 30 + 34;
  const height = statusStartY + statusLines.length * 22 + 42;

  const positioningText = positioningLines
    .map(
      (line, index) =>
        `<text x="${OUTER_PADDING}" y="${positioningStartY + index * 30}" fill="${tokens.bodyText}" font-size="22" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
    )
    .join("");
  const statusText = statusLines
    .map(
      (line, index) =>
        `<text x="${OUTER_PADDING}" y="${statusStartY + index * 22}" fill="${tokens.mutedText}" font-size="17" font-family="${MONO_FONT}">${escapeXml(line)}</text>`
    )
    .join("");

  const body = `
  <circle cx="842" cy="102" r="84" fill="${tokens.bubbleA}"/>
  <circle cx="878" cy="132" r="44" fill="${tokens.bubbleB}"/>
  <circle cx="786" cy="154" r="32" fill="${tokens.bubbleC}"/>
  <text x="${OUTER_PADDING}" y="${nameY}" fill="${tokens.titleText}" font-size="66" font-weight="900" font-family="${BODY_FONT}">${escapeXml(content.name)}</text>
  <text x="${OUTER_PADDING}" y="${titleY}" fill="${tokens.bodyText}" font-size="28" font-weight="700" font-family="${BODY_FONT}">${escapeXml(content.title)}</text>
  ${positioningText}
  ${statusText}`;

  return panelShell("", height, "title-card", body, `${content.name} title card`, theme);
}

export function renderProfileSummaryPanelSvg(content: ProfileContent, theme: ProfileTheme): string {
  const tokens = getThemeTokens(theme);
  const introLines = wrapText(content.intro, 72);
  const leftTitle = "Leadership + Ownership";
  const rightTitle = "Systems + Delivery";
  const leftItems = content.strengths.slice(0, 2).flatMap((line) => wrapText(line, 34));
  const rightItems = content.strengths.slice(2).flatMap((line) => wrapText(line, 34));
  const introStartY = 120;
  const cardsY = introStartY + introLines.length * 24 + 34;
  const cardHeight = 144;
  const height = cardsY + cardHeight + 28;

  const introText = introLines
    .map(
      (line, index) =>
        `<text x="${OUTER_PADDING}" y="${introStartY + index * 24}" fill="${tokens.bodyText}" font-size="19" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
    )
    .join("");

  const leftText = leftItems
    .map(
      (line, index) =>
        `<text x="58" y="${cardsY + 62 + index * 24}" fill="${tokens.titleText}" font-size="19" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
    )
    .join("");
  const rightText = rightItems
    .map(
      (line, index) =>
        `<text x="518" y="${cardsY + 62 + index * 24}" fill="${tokens.titleText}" font-size="19" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
    )
    .join("");

  const body = `
  ${introText}
  <rect x="32" y="${cardsY}" width="410" height="${cardHeight}" rx="20" fill="${tokens.cardFill}" stroke="${tokens.cardStroke}"/>
  <text x="58" y="${cardsY + 28}" fill="${theme === "dark" ? "#7DD3FC" : "#0369A1"}" font-size="14" font-weight="700" font-family="${MONO_FONT}" letter-spacing="0.06em">${escapeXml(leftTitle.toUpperCase())}</text>
  ${leftText}
  <rect x="492" y="${cardsY}" width="436" height="${cardHeight}" rx="20" fill="${tokens.cardAltFill}" stroke="${tokens.cardAltStroke}"/>
  <text x="518" y="${cardsY + 28}" fill="${theme === "dark" ? "#FDBA74" : "#C2410C"}" font-size="14" font-weight="700" font-family="${MONO_FONT}" letter-spacing="0.06em">${escapeXml(rightTitle.toUpperCase())}</text>
  ${rightText}`;

  return panelShell("SUMMARY", height, "summary-panel", body, "Leadership Summary", theme);
}

export function renderCapabilitiesPanelSvg(content: ProfileContent, theme: ProfileTheme): string {
  const tokens = getThemeTokens(theme);
  const columns = 3;
  const gap = 18;
  const columnWidth = 280;
  const cardHeight = 182;
  const startY = 112;

  const cards = content.stackGroups.map((group, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    const x = OUTER_PADDING + col * (columnWidth + gap);
    const y = startY + row * (cardHeight + gap);
    const lines = wrapText(group.items.map((item) => item.name).join(" · "), 24);
    const titleLines = wrapText(group.label, 18);
    const titleText = titleLines
      .slice(0, 2)
      .map(
        (line, lineIndex) =>
          `<text x="${x + 18}" y="${y + 34 + lineIndex * 22}" fill="${tokens.titleText}" font-size="21" font-weight="800" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
      )
      .join("");
    const bodyText = lines
      .slice(0, 4)
      .map(
        (line, lineIndex) =>
          `<text x="${x + 18}" y="${y + 92 + lineIndex * 24}" fill="${tokens.bodyText}" font-size="19" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
      )
      .join("");

    return `
  <rect x="${x}" y="${y}" width="${columnWidth}" height="${cardHeight}" rx="22" fill="${tokens.cardFill}" stroke="${tokens.cardStroke}"/>
  ${titleText}
  <rect x="${x + 18}" y="${y + 64}" width="60" height="3" rx="1.5" fill="${index % 3 === 0 ? tokens.accentStart : index % 3 === 1 ? tokens.accentMid : "#22C55E"}"/>
  ${bodyText}`;
  });

  const rows = Math.ceil(content.stackGroups.length / columns);
  const height = startY + rows * cardHeight + (rows - 1) * gap + 28;

  return panelShell("STACK", height, "capabilities-panel", cards.join(""), "Selected Capabilities", theme);
}

export function renderStoryPanelSvg(content: ProfileContent, theme: ProfileTheme): string {
  const tokens = getThemeTokens(theme);
  const storyLines = wrapText(content.story, 76);
  const startY = 122;
  const storyText = storyLines
    .map(
      (line, index) =>
        `<text x="${OUTER_PADDING}" y="${startY + index * 32}" fill="${tokens.bodyText}" font-size="24" font-family="${BODY_FONT}">${escapeXml(line)}</text>`
    )
    .join("");
  const height = startY + storyLines.length * 32 + 34;

  return panelShell("STORY", height, "story-panel", storyText, "Career Story", theme);
}

export function renderContactIconSvg(kind: "email" | "linkedin" | "location", theme: ProfileTheme): string {
  const tokens = getThemeTokens(theme);
  const size = 92;
  const icon =
    kind === "email"
      ? renderEmailIcon(20, 27)
      : kind === "linkedin"
        ? renderLinkedinIcon(20, 20)
        : renderLocationIcon(20, 16);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title">
  <title id="title">${kind}</title>
  <circle cx="46" cy="46" r="41" stroke="${tokens.frameStroke}" stroke-width="2"/>
  ${icon}
</svg>`;
}
