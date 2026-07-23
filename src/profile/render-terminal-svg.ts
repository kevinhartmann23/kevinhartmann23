import type { ProfileContent } from "./content.js";

const escapeXml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

type PromptStep = {
  command: string;
  outputLines: string[];
  promptColor: string;
  outputColor: string;
  typingDurationMs: number;
  loadingDurationMs: number;
};

type TimedPromptStep = PromptStep & {
  startMs: number;
  typingEndMs: number;
  loadingEndMs: number;
  outputEndMs: number;
};

type PromptRenderParts = {
  commandClip: string;
  promptText: string;
  loading: string;
  output: string;
  nextY: number;
};

const COMMAND_LINE_HEIGHT = 22;
const COMMAND_CLIP_HEIGHT = 28;
const OUTPUT_LINE_HEIGHT = 19;
const STEP_GAP = 6;
const TEXT_START_Y = 88;
const TEXT_START_X = 56;
const COMMAND_FONT_SIZE = 17;
const OUTPUT_FONT_SIZE = 15;
const TERMINAL_TEXT_WIDTH = 840;
const COMMAND_CHAR_WIDTH = 10.2;
const LOADING_DOT_RADIUS = 2.5;
const LOADING_DOT_GAP = 12;
const LOADING_DOT_OFFSET_X = 12;
const LOADING_DOT_OFFSET_Y = -7;
const LOADING_DOT_PULSE_DURATION_MS = 600;
const LOADING_DOT_STAGGER_MS = 150;
const OUTPUT_REVEAL_DURATION_MS = 250;
const INTER_PROMPT_DELAY_MS = 250;
const TERMINAL_FONT_FAMILY =
  "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

function wrapText(value: string, maxChars: number): string[] {
  const words = value.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (word.length > maxChars) {
      if (current) {
        lines.push(current);
        current = "";
      }

      for (let start = 0; start < word.length; start += maxChars) {
        lines.push(word.slice(start, start + maxChars));
      }

      continue;
    }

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

function ellipsizeLine(value: string): string {
  if (value.length <= 1) {
    return "…";
  }

  return `${value.slice(0, Math.max(1, value.length - 1))}…`;
}

function fitLinesToCount(lines: string[], maxLines: number): string[] {
  if (maxLines <= 0) {
    return [];
  }

  if (lines.length <= maxLines) {
    return lines;
  }

  const visible = lines.slice(0, maxLines);
  const lastIndex = visible.length - 1;
  const lastLine = visible[lastIndex] ?? "";

  visible[lastIndex] = ellipsizeLine(lastLine);

  return visible;
}

function measureCommandTextWidth(command: string): number {
  const promptText = `$ ${command}`;
  const measuredWidth = promptText.length * COMMAND_CHAR_WIDTH;

  return Math.min(TERMINAL_TEXT_WIDTH, Math.ceil(measuredWidth));
}

function renderPromptGroup(
  step: TimedPromptStep,
  index: number,
  startY: number
): PromptRenderParts {
  const commandClipId = `command-clip-${index}`;
  const commandWidth = measureCommandTextWidth(step.command);
  const loadingBaseX = TEXT_START_X + commandWidth + LOADING_DOT_OFFSET_X;
  const loadingCenterY = startY + LOADING_DOT_OFFSET_Y;
  const outputLineParts: string[] = [];
  let currentY = startY + COMMAND_LINE_HEIGHT;

  for (const outputLine of step.outputLines) {
    const wrappedLines = fitLinesToCount(wrapText(outputLine, 58), 1);

    for (const line of wrappedLines) {
      outputLineParts.push(
        `<text x="${TEXT_START_X}" y="${currentY}" fill="${step.outputColor}" font-size="${OUTPUT_FONT_SIZE}" font-family="${TERMINAL_FONT_FAMILY}">${escapeXml(line)}</text>`
      );
      currentY += OUTPUT_LINE_HEIGHT;
    }
  }

  return {
    commandClip: `<clipPath id="${commandClipId}"><rect x="${TEXT_START_X}" y="${startY - COMMAND_LINE_HEIGHT}" width="0" height="${COMMAND_CLIP_HEIGHT}"><animate attributeName="width" from="0" to="${commandWidth}" begin="${step.startMs}ms" dur="${step.typingDurationMs}ms" fill="freeze"/></rect></clipPath>`,
    promptText: `<text x="${TEXT_START_X}" y="${startY}" fill="${step.promptColor}" font-size="${COMMAND_FONT_SIZE}" font-family="${TERMINAL_FONT_FAMILY}" textLength="${commandWidth}" lengthAdjust="spacingAndGlyphs" clip-path="url(#${commandClipId})">$ ${escapeXml(step.command)}</text>`,
    loading: `<g id="loading-ellipsis-${index}" opacity="0"><set attributeName="opacity" to="1" begin="${step.typingEndMs}ms" fill="freeze"/><set attributeName="opacity" to="0" begin="${step.loadingEndMs}ms" fill="freeze"/><circle cx="${loadingBaseX}" cy="${loadingCenterY}" r="${LOADING_DOT_RADIUS}" fill="${step.promptColor}"><animate attributeName="opacity" values="0.2;1;0.2" begin="${step.typingEndMs}ms" dur="${LOADING_DOT_PULSE_DURATION_MS}ms" repeatCount="indefinite"/></circle><circle cx="${loadingBaseX + LOADING_DOT_GAP}" cy="${loadingCenterY}" r="${LOADING_DOT_RADIUS}" fill="${step.promptColor}"><animate attributeName="opacity" values="0.2;1;0.2" begin="${step.typingEndMs + LOADING_DOT_STAGGER_MS}ms" dur="${LOADING_DOT_PULSE_DURATION_MS}ms" repeatCount="indefinite"/></circle><circle cx="${loadingBaseX + LOADING_DOT_GAP * 2}" cy="${loadingCenterY}" r="${LOADING_DOT_RADIUS}" fill="${step.promptColor}"><animate attributeName="opacity" values="0.2;1;0.2" begin="${step.typingEndMs + LOADING_DOT_STAGGER_MS * 2}ms" dur="${LOADING_DOT_PULSE_DURATION_MS}ms" repeatCount="indefinite"/></circle></g>`,
    output: `<g id="output-group-${index}" opacity="0"><set attributeName="opacity" to="1" begin="${step.loadingEndMs}ms" fill="freeze"/><animate attributeName="opacity" from="0" to="1" begin="${step.loadingEndMs}ms" dur="${OUTPUT_REVEAL_DURATION_MS}ms" fill="freeze"/>${outputLineParts.join("")}</g>`,
    nextY: currentY + STEP_GAP
  };
}

function renderFinalCursor(finalY: number, beginMs: number): string {
  return `<rect x="${TEXT_START_X}" y="${finalY}" width="12" height="16" fill="#5eead4" opacity="0"><set attributeName="opacity" to="1" begin="${beginMs}ms" fill="freeze"/><animate attributeName="opacity" values="1;0;1" begin="${beginMs}ms" dur="1100ms" repeatCount="indefinite"/></rect>`;
}

function buildPromptSteps(content: ProfileContent): PromptStep[] {
  return [
    {
      command: "whoami --name --title --company",
      outputLines: [
        content.name,
        content.title,
        "Leadership-minded builder of product software"
      ],
      promptColor: "#5eead4",
      outputColor: "#f8fafc",
      typingDurationMs: 900,
      loadingDurationMs: 500
    },
    {
      command: "techstack --languages --platforms",
      outputLines: [
        "TypeScript · React · Node.js",
        "GraphQL · PostgreSQL · Temporal",
        "OpenTelemetry · Datadog · AWS"
      ],
      promptColor: "#5eead4",
      outputColor: "#cbd5e1",
      typingDurationMs: 950,
      loadingDurationMs: 500
    },
    {
      command: "status --focus --location",
      outputLines: [
        "Open to senior full-stack roles with leadership scope",
        content.location
      ],
      promptColor: "#5eead4",
      outputColor: "#86efac",
      typingDurationMs: 850,
      loadingDurationMs: 450
    }
  ];
}

function buildTimeline(steps: PromptStep[]): TimedPromptStep[] {
  let cursorMs = 0;

  return steps.map((step) => {
    const startMs = cursorMs;
    const typingEndMs = startMs + step.typingDurationMs;
    const loadingEndMs = typingEndMs + step.loadingDurationMs;
    const outputEndMs = loadingEndMs + OUTPUT_REVEAL_DURATION_MS;

    cursorMs = outputEndMs + INTER_PROMPT_DELAY_MS;

    return {
      ...step,
      startMs,
      typingEndMs,
      loadingEndMs,
      outputEndMs
    };
  });
}

export function renderTerminalHeroSvg(content: ProfileContent): string {
  const promptSteps = buildTimeline(buildPromptSteps(content));

  let currentY = TEXT_START_Y;
  const promptTextParts: string[] = [];
  const commandClipParts: string[] = [];
  const loadingParts: string[] = [];
  const outputParts: string[] = [];

  for (const [index, step] of promptSteps.entries()) {
    const promptGroup = renderPromptGroup(step, index, currentY);
    commandClipParts.push(promptGroup.commandClip);
    promptTextParts.push(promptGroup.promptText);
    loadingParts.push(promptGroup.loading);
    outputParts.push(promptGroup.output);
    currentY = promptGroup.nextY;
  }

  const cursorHeight = 16;
  const cursorY = Math.min(currentY - 4, 318);
  const finalCursorBeginMs = promptSteps[promptSteps.length - 1]?.outputEndMs ?? 0;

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
    ${commandClipParts.join("")}
  </defs>
  <rect x="24" y="24" width="912" height="312" rx="22" fill="url(#bg)" filter="url(#shadow)"/>
  <rect x="24" y="24" width="912" height="40" rx="22" fill="#0f172a"/>
  <circle cx="52" cy="44" r="6" fill="#fb7185"/>
  <circle cx="72" cy="44" r="6" fill="#fbbf24"/>
  <circle cx="92" cy="44" r="6" fill="#34d399"/>
  <text x="128" y="49" fill="#64748b" font-size="${OUTPUT_FONT_SIZE}" font-family="${TERMINAL_FONT_FAMILY}">kevin@github-profile: ~</text>
  ${promptTextParts.join("")}
  ${loadingParts.join("")}
  ${outputParts.join("")}
  ${renderFinalCursor(cursorY, finalCursorBeginMs)}
</svg>`;
}
